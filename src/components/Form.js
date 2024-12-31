import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { ToastContainer, toast } from 'react-toastify';
import Snowfall from 'react-snowfall';
import 'react-toastify/dist/ReactToastify.css';
import lidersLogo from './liders-logo-png.png';

const Form = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || phone === '+998') {
      toast.error('Iltimos, barcha maydonlarni to\'ldiring.');
      return;
    }

    setLoading(true);

    const q = query(collection(db, 'users'), where('phone', '==', phone));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      toast.error('Siz allaqachon ro\'yxatdan o\'tganingiz uchun, iltimos boshqa telefon raqamini kiriting.');
      setLoading(false);
      return;
    }

    try {
      await addDoc(collection(db, 'users'), {
        name,
        phone,
        timestamp: serverTimestamp()
      });
      toast.success('Ro\'yxatdan o\'tdingiz!');
      toast.info('Siz bilan aloqaga chiqishimizni kuting...');
      setName('');
      setPhone('+998');
    } catch (error) {
      console.error('Xato: ', error);
      toast.error('Ma\'lumot yuborishda xato yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Liders School || Register";
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen relative" style={{ backgroundColor: '#212529' }}>
      <Snowfall color="white" snowflakeCount={200} />
      <form
        onSubmit={handleSubmit}
        className="bg-[#2a2d34] p-6 rounded-lg shadow-lg w-full max-w-md"
        style={{ border: '1px solid #3a3d45' }}
      >
        <div className="flex flex-col items-center mb-6">
          {/* Liders School Logo */}
          <img src={lidersLogo} alt="Liders School Logo" className="w-24 h-24 mb-2" />
          <h1 className="text-xl font-bold text-white">Liders School</h1>
          <p className="text-gray-400 text-3xl">Ro'yxatdan o'tish</p>
        </div>
        <input
          type="text"
          placeholder="Ism"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-[#343a40] text-white placeholder-gray-500 border border-gray-600 p-2 mb-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          type="tel"
          placeholder="Telefon raqami"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="bg-[#343a40] text-white placeholder-gray-500 border border-gray-600 p-2 mb-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded-lg w-full hover:bg-blue-600"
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
      <ToastContainer />
    </div>
  );
};

export default Form;
