import { addDoc, collection, doc, serverTimestamp, setDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

// İki istifadəçinin chat ID-sini yaradırıq
export const getChatId = (uid1: string, uid2: string) => {
  return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
};

// Mesaj göndərmək
export const sendMessage = async (chatId: string, senderId: string, text: string) => {
  await addDoc(collection(db, "chats", chatId, "messages"), {
    senderId,
    text,
    createdAt: serverTimestamp(),
  });
};

// Mesajları dinləmək (real-time)
export const listenMessages = (chatId: string, callback: any) => {
  const q = query(
    collection(db, "chats", chatId, "messages"),
    orderBy("createdAt", "asc")
  );
  return onSnapshot(q, callback);
};

// İstifadəçini Firestore-da saxlamaq (login-dən sonra)
export const saveUser = async (uid: string, data: any) => {
  await setDoc(doc(db, "users", uid), data, { merge: true });
};
