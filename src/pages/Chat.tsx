import React, { useEffect, useState } from "react";
import { collection, query, onSnapshot, addDoc, orderBy } from "firebase/firestore";
import { db, auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

import "../assets/scss/pages/_chat.scss";

const Chat: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user: any) => {
      setCurrentUser(user);
    });
    return () => unsub();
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

    const q = query(collection(db, "chats", chatId, "messages"), orderBy("time", "asc"));

    const unsub = onSnapshot(q, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((m) => list.push(m.data()));
      setMessages(list);
    });

    return () => unsub();
  }, [selectedUser, currentUser]);

  const sendMessage = async () => {
    if (!text.trim() || !selectedUser || !currentUser) return;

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
    <div className="chat-page">
      {/* USER LIST */}
      <div className="chat-users">
        <h2 className="chat-title">Users</h2>

        {users
          .filter((u) => u.uid !== currentUser?.uid)
          .map((u) => (
            <div
              key={u.uid}
              className={`chat-userItem ${selectedUser?.uid === u.uid ? "is-active" : ""}`}
              onClick={() => setSelectedUser(u)}
            >
              {u.displayName || u.email}
            </div>
          ))}
      </div>

      {/* CHAT SECTION */}
      <div className="chat-section">
        {!selectedUser ? (
          <h2 className="chat-title">Select user to chat</h2>
        ) : (
          <>
            <h2 className="chat-header">
              Chat with: {selectedUser.displayName || selectedUser.email}
            </h2>

            <div className="chat-messages">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`chat-message ${
                    msg.from === currentUser?.uid ? "is-me" : "is-them"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="chat-inputRow">
              <input
                className="chat-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a message..."
              />
              <button className="chat-sendBtn" onClick={sendMessage}>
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
