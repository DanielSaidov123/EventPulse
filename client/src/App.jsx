import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import { Toaster } from 'react-hot-toast';

// קומפוננטות
import Navbar from './components/Navbar';

// דפים
import HomePage from './pages/Home';
import LoginPage from './pages/Login';
import RegisterPage from './pages/RegisterPage';
import MyTicketsPage from './pages/MyTicketsPage'; // אנחנו נבנה אותו מיד

// קומפוננטה להגנה על נתיבים (רק למחוברים)
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      {/* תמיכה בכתיבה מימין לשמאל ופונט נקי */}
      <div className="min-h-screen bg-gray-50 text-right" dir="rtl">
        
        {/* הודעות קופצות מעוצבות */}
        <Toaster 
          position="top-center" 
          toastOptions={{
            duration: 3000,
            style: { fontFamily: 'sans-serif' }
          }} 
        />
        
        {/* סרגל ניווט עליון */}
        <Navbar />

        {/* תוכן העמודים */}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            {/* נתיבים ציבוריים */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* נתיבים מוגנים (רק מי שמחובר יכול לראות) */}
            <Route 
              path="/my-tickets" 
              element={
                <PrivateRoute>
                  <MyTicketsPage />
                </PrivateRoute>
              } 
            />

            {/* דף 404 */}
            <Route path="*" element={
              <div className="text-center mt-20">
                <h1 className="text-4xl font-bold text-gray-800">404</h1>
                <p className="text-gray-600">הדף שחיפשת לא קיים במערכת</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
