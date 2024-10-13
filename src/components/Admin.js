// src/components/Admin.js
import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Liders School || Admin"
    })

  // Fetching users
  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(userList);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Function to delete a user
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'users', id));
      toast.success('Foydalanuvchi o\'chirildi!');
      console.log('User deleted:', id);
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Foydalanuvchini o\'chirishda xato yuz berdi!');
    }
  };

  // Function to copy phone number to clipboard
  const handleCopyPhone = (phone) => {
    navigator.clipboard.writeText(phone).then(() => {
      toast.success(`Telefon raqami nusxalandi: ${phone}`);
    }).catch((error) => {
      console.error('Error copying phone number:', error);
      toast.error('Telefon raqamini nusxalashda xato yuz berdi!');
    });
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Fixed Header */}
      <header className="bg-red-500 text-white py-4 fixed w-full z-10">
        <h1 className="text-center text-2xl font-bold">Liders School Admin Panel</h1>
      </header>

      <div className="flex-1 p-6 pt-20"> {/* Added padding to avoid overlap with fixed header */}
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick draggable pauseOnHover />
        <h2 className="text-2xl font-bold mb-4">Foydalanuvchilar ro'yxati</h2>
        <p className="text-lg mb-4">Jami ro'yxatdan o'tganlar soni: <span className="font-bold">{users.length}</span></p>
        {loading ? (
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
          </div>
        ) : users.length === 0 ? (
          <p className="text-gray-500">Hali foydalanuvchilar yo'q.</p>
        ) : (
          <ul className="space-y-4"> {/* Space between list items */}
            {users.map(user => (
              <li key={user.id} className="border p-4 mb-2 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <div>
                  <p className="text-lg font-semibold">{user.name} (<span className="text-blue-500">{user.phone}</span>)</p>
                  <p className="text-gray-600">{user.timestamp?.toDate().toLocaleString()}</p>
                </div>
                <div className="flex space-x-2 mt-3 sm:mt-0"> {/* Space between buttons */}
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    O'chirish
                  </button>
                  <button
                    onClick={() => handleCopyPhone(user.phone)}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                  >
                    Nusxa olish
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Admin;
