import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { registerUser } from '../api/eventApi';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerUser(formData);
      toast.success('נרשמת בהצלחה! עכשיו אפשר להתחבר');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'ההרשמה נכשלה, נסה אימייל אחר');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center mt-20">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 text-right">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-6">יצירת חשבון</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">שם מלא</label>
            <input 
              type="text"
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition text-right"
              placeholder="ישראל ישראלי"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">אימייל</label>
            <input 
              type="email"
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
              placeholder="example@gmail.com"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-1 font-medium">סיסמה</label>
            <input 
              type="password"
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
              placeholder="••••••••"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-95 disabled:bg-gray-400"
          >
            {loading ? 'יוצר חשבון...' : 'הרשם עכשיו'}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          כבר יש לך חשבון?{' '}
          <Link to="/login" className="text-green-600 font-bold hover:underline">הכנס כאן</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
