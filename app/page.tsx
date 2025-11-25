"use client";
import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [editId, setEditId] = useState<string | null>(null);

  const usersCollection = collection(db, "users");

  const fetchUsers = async () => {
    const snapshot = await getDocs(usersCollection);
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async () => {
    if (editId) {
      const ref = doc(db, "users", editId);
      await updateDoc(ref, { name, email });
      setEditId(null);
    } else {
      await addDoc(usersCollection, { name, email });
    }
    setName("");
    setEmail("");
    fetchUsers();
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, "users", id));
    fetchUsers();
  };

  const handleEdit = (user: any) => {
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-6 flex justify-center items-center">
      <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-2xl w-full max-w-xl">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-blue-700">
          65056986 Cheewanont Chamnanrob Sec002
        </h1>
        <h1 className="text-3xl font-extrabold text-center mb-6 text-blue-700">
          Firebase CRUD
        </h1>

        <div className="space-y-4 mb-8">
          <input
            type="text"
            placeholder="Enter Name"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400 outline-none text-blue-700"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400 outline-none text-blue-700"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all py-3 text-white rounded-xl font-semibold shadow-md"
          >
            {editId ? "Update User" : "Add User"}
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-4 text-gray-800">User List</h2>

        <div className="space-y-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm flex justify-between items-center hover:shadow-md transition-all"
            >
              <div>
                <p className="text-lg font-semibold text-blue-700">{u.name}</p>
                <p className="text-sm text-gray-500">{u.email}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(u)}
                  className="px-4 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg shadow transition-all"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(u.id)}
                  className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
