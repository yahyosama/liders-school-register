import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { ToastContainer, toast } from 'react-toastify';
import Snowfall from 'react-snowfall';
import 'react-toastify/dist/ReactToastify.css';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, userId: null });

  useEffect(() => {
    document.title = "Liders School || Admin";

    const q = query(collection(db, 'users'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(userList);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async () => {
    if (!deleteModal.userId) return;

    try {
      await deleteDoc(doc(db, 'users', deleteModal.userId));
      toast.success("Foydalanuvchi o'chirildi!");
      console.log('User deleted:', deleteModal.userId);
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error("Foydalanuvchini o'chirishda xato yuz berdi!");
    } finally {
      setDeleteModal({ isOpen: false, userId: null });
    }
  };

  const handleCopyPhone = (phone) => {
    navigator.clipboard.writeText(phone).then(() => {
      toast.success(`Telefon raqami nusxalandi: ${phone}`);
    }).catch((error) => {
      console.error('Error copying phone number:', error);
      toast.error('Telefon raqamini nusxalashda xato yuz berdi!');
    });
  };

  return (
    <div className="flex flex-col min-h-screen relative bg-gray-900">
      <Snowfall color="white" snowflakeCount={500} />

      <header className="bg-red-500 text-white py-4 fixed w-full z-10">
        <h1 className="text-center text-2xl font-bold">Liders School Admin Panel</h1>
      </header>

      <div className="flex-1 pt-20 p-6">
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick draggable pauseOnHover />
        <h2 className="text-2xl font-bold mb-4 text-white">Foydalanuvchilar ro'yxati</h2>
        <p className="text-lg mb-4 text-gray-200">Jami ro'yxatdan o'tganlar soni: <span className="font-bold">{users.length}</span></p>

        {loading ? (
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
          </div>
        ) : users.length === 0 ? (
          <p className="text-gray-100">Hali foydalanuvchilar yo'q.</p>
        ) : (
          <div className="overflow-y-auto max-h-[calc(100vh-150px)]">
            <ul className="space-y-4">
              {users.map(user => (
                <li
                  key={user.id}
                  className="border p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gray-800 text-white"
                >
                  <div>
                    <p className="text-lg font-semibold">{user.name} (<span className="text-blue-400">{user.phone}</span>)</p>
                    <p className="text-gray-400">{user.timestamp?.toDate().toLocaleString()}</p>
                  </div>
                  <div className="flex space-x-2 mt-3 sm:mt-0">
                    <button
                      onClick={() => setDeleteModal({ isOpen: true, userId: user.id })}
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
          </div>
        )}

        {deleteModal.isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-96">
              <h3 className="text-xl font-bold mb-4 text-white">Tasdiqlash</h3>
              <p className="mb-4 text-gray-300`">Foydalanuvchini rostan ham o'chirmoqchimisiz?</p>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setDeleteModal({ isOpen: false, userId: null })}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Bekor qilish
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  O'chirish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
