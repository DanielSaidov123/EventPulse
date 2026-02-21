import React, { useEffect, useState } from 'react';
import { fetchMyTickets } from '../api/eventApi';
import toast from 'react-hot-toast';
import { Ticket, Calendar, MapPin } from 'lucide-react'; // אייקונים מוסיפים המון ל-UI

const MyTicketsPage = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const { data } = await fetchMyTickets();
        setTickets(data);
      } catch (error) {
        toast.error('לא הצלחנו לטעון את הכרטיסים שלך');
      } finally {
        setLoading(false);
      }
    };
    loadTickets();
  }, []);

  if (loading) return <div className="text-center mt-20 text-gray-500 animate-pulse text-xl">בודק מה יש לנו בכיס... 🎫</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-slate-900 mb-8 border-r-4 border-blue-500 pr-4">הכרטיסים שלי</h1>

      {tickets.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-inner text-center border-2 border-dashed border-gray-200">
          <Ticket className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">עדיין לא קנית כרטיסים לאף אירוע.</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="mt-4 text-blue-600 font-bold hover:underline"
          >
            בוא נראה מה קורה הערב?
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {tickets.map((ticket) => (
            <div key={ticket._id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:bg-blue-50 transition-colors">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold text-slate-800">{ticket.eventTitle || "שם האירוע"}</h3>
                <div className="flex items-center text-sm text-gray-500 gap-4 mt-1">
                  <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(ticket.purchaseDate).toLocaleDateString('he-IL')}</span>
                  <span className="flex items-center gap-1"><MapPin size={14}/> {ticket.location || "מיקום כללי"}</span>
                </div>
              </div>
              
              <div className="text-left">
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  מאושר
                </div>
                <p className="text-[10px] text-gray-400 mt-2">ID: {ticket._id.slice(-6)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTicketsPage;
