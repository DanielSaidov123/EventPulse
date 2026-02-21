import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { loginUser } from '../api/eventApi';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await loginUser(formData);
      // שמירת הטוקן ופרטי המשתמש (אם השרת מחזיר אותם)
      localStorage.setItem('token', data.token);
      
      toast.success(`ברוך הבא, ${data.user?.name || 'טוב לראות אותך'}!`);
      navigate('/'); // חזרה לדף הבית
    } catch (error) {
      toast.error(error.response?.data?.message || 'שגיאה בהתחברות. בדוק את הפרטים');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center mt-20">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-6">התחברות</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">אימייל</label>
            <input 
              type="email"
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="your@email.com"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-1 font-medium">סיסמה</label>
            <input 
              type="password"
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="••••••••"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-95 disabled:bg-gray-400"
          >
            {loading ? 'מתחבר...' : 'כניסה'}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          עדיין אין לך חשבון?{' '}
          <Link festivals to="/register" className="text-blue-600 font-bold hover:underline">הרשם כאן</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
