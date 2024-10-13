// src/components/Form.js
import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { ToastContainer, toast } from 'react-toastify'; // Import Toastify
import 'react-toastify/dist/ReactToastify.css'; // Import Toastify CSS
import lidersLogo from './liders-logo-png.png'; // Import your Liders School logo

const Form = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998'); // Set default phone prefix to +998
  const [loading, setLoading] = useState(false); // Loader state

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || phone === '+998') { // Check if phone is only the prefix
      toast.error('Iltimos, barcha maydonlarni to\'ldiring.'); // Show error toast
      return;
    }

    setLoading(true); // Show loader when submission starts

    // Check if phone number already exists
    const q = query(collection(db, 'users'), where('phone', '==', phone));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      // Phone number already registered
      toast.error('Siz allaqachon ro\'yxatdan o\'tganingiz uchun, iltimos boshqa telefon raqamini kiriting.'); // Show error toast
      setLoading(false); // Hide loader
      return;
    }

    // Proceed to add new user if phone number is not found
    try {
      await addDoc(collection(db, 'users'), {
        name,
        phone,
        timestamp: serverTimestamp()
      });
      toast.success('Ro\'yxatdan o\'tdingiz!'); // Show success toast
      toast.info('Siz bilan aloqaga chiqishimizni kuting...'); // Show info toast after success
      setName('');
      setPhone('+998'); // Reset phone to default prefix
    } catch (error) {
      console.error('Xato: ', error);
      toast.error('Ma\'lumot yuborishda xato yuz berdi.'); // Show error toast
    } finally {
      setLoading(false); // Hide loader after submission
    }
  };

    useEffect(() => {
        document.title = "Liders School || Register"
    })

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          {/* Liders School Logo */}
          <img src={lidersLogo} alt="Liders School Logo" className="w-24 h-24 mb-2" />
          <h1 className="text-xl font-bold">Liders School</h1>
          <p className="text-gray-600 text-3xl">Ro'yxatdan o'tish</p>
        </div>
        <input
          type="text"
          placeholder="Ism"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 mb-4 w-full"
          required
        />
        <input
          type="tel"
          placeholder="Telefon raqami"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border p-2 mb-4 w-full"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded-lg w-full"
          disabled={loading} // Disable button when loading
        >
          {loading ? 'Jo\'natilmoqda...' : "Jo'natish"}
        </button>
        {loading && (
          <div className="flex justify-center mt-4">
            {/* Loader spinner */}
            <div className="animate-spin rounded-full h-8 w-8 border-t-4 border-blue-500 border-solid"></div>
          </div>
        )}
      </form>
      <ToastContainer /> {/* Add ToastContainer for showing notifications */}
    </div>
  );
};

export default Form;
