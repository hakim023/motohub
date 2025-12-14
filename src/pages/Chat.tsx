import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  onSnapshot,
  addDoc,
  orderBy,
} from "firebase/firestore";
import { db, auth } from "../firebase"; 
import { onAuthStateChanged } from "firebase/auth";

const Chat: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    onAuthStateChanged(auth, (user: any) => {
      setCurrentUser(user);
    });
  }, []);

  useEffect(() => {
    const q = query(collection(db, "users"));
    const unsub = onSnapshot(q, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((d) => list.push(d.data()));
      setUsers(list);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!selectedUser || !currentUser) return;

    const chatId =
      currentUser.uid > selectedUser.uid
        ? currentUser.uid + selectedUser.uid
        : selectedUser.uid + currentUser.uid;

    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("time", "asc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((m) => list.push(m.data()));
      setMessages(list);
    });

    return () => unsub();
  }, [selectedUser, currentUser]);

  const sendMessage = async () => {
    if (!text.trim() || !selectedUser) return;

    const chatId =
      currentUser.uid > selectedUser.uid
        ? currentUser.uid + selectedUser.uid
        : selectedUser.uid + currentUser.uid;

    await addDoc(collection(db, "chats", chatId, "messages"), {
      from: currentUser.uid,
      to: selectedUser.uid,
      text,
      time: Date.now(),
    });

    setText("");
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.userList}>
        <h2 style={styles.title}>Users</h2>

        {users
          .filter((u) => u.uid !== currentUser?.uid)
          .map((u) => (
            <div
              key={u.uid}
              style={{
                ...styles.userItem,
                background:
                  selectedUser?.uid === u.uid ? "#334155" : "#1e293b",
              }}
              onClick={() => setSelectedUser(u)}
            >
              {u.displayName || u.email}
            </div>
          ))}
      </div>

      <div style={styles.chatSection}>
        {!selectedUser ? (
          <h2 style={styles.title}>Select user to chat</h2>
        ) : (
          <>
            <h2 style={styles.chatHeader}>
              Chat with: {selectedUser.displayName || selectedUser.email}
            </h2>

            <div style={styles.messagesBox}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.message,
                    ...(msg.from === currentUser?.uid
                      ? styles.myMessage
                      : styles.theirMessage),
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div style={styles.inputBox}>
              <input
                style={styles.input}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a message..."
              />
              <button style={styles.sendBtn} onClick={sendMessage}>
                Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Chat;


const styles: any = {
  container: {
    display: "flex",
    height: "100vh",
    background: "#141e38ff",
    color: "white",
  },

  userList: {
    width: "25%",
    borderRight: "1px solid #1e293b",
    padding: "20px",
    overflowY: "auto",
  },

  title: {
    fontSize: "20px",
    marginBottom: "20px",
  },

  userItem: {
    padding: "12px",
    background: "#1e293b",
    borderRadius: "8px",
    marginBottom: "10px",
    cursor: "pointer",
  },

  chatSection: {
    width: "75%",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },

  chatHeader: {
    fontSize: "18px",
    marginBottom: "20px",
  },

  messagesBox: {
    flex: 1,
    background: "#8c9c1fff",
    borderRadius: "8px",
    padding: "15px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
  },

  message: {
    padding: "10px 14px",
    borderRadius: "10px",
    marginBottom: "10px",
    maxWidth: "60%",
    wordBreak: "break-word",
  },

  myMessage: {
    background: "#3b82f6",
    alignSelf: "flex-end",
  },

  theirMessage: {
    background: "#29bd5dff",
    alignSelf: "flex-start",
  },

  inputBox: {
    display: "flex",
    marginTop: "15px",
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },

  sendBtn: {
    marginLeft: "10px",
    padding: "10px 14px",
    borderRadius: "8px",
    background: "#3b82f6",
    border: "none",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
