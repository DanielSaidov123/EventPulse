import React, { useEffect, useState } from 'react';
import { fetchAllEvents, buyTicketApi } from '../api/eventApi'; // תוודא שהנתיב נכון
import EventCard from '../components/EventCard';
import toast from 'react-hot-toast';

const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const { data } = await fetchAllEvents();
      setEvents(data);
    } catch (error) {
      toast.error('לא הצלחנו לטעון את האירועים');
    } finally {
      setLoading(false);
    }
  };

  const handleBuyTicket = async (eventId) => {
    try {
      await buyTicketApi(eventId);
      toast.success('הכרטיס נרכש בהצלחה! תהנה 🎉');
    } catch (error) {
      toast.error(error.response?.data?.message || 'רכישת הכרטיס נכשלה');
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen italic text-gray-500">
      טוען אירועים שווים... 🎸
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="max-w-6xl mx-auto mb-10 text-right">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">כל האירועים</h1>
        <p className="text-gray-600">מצא את ההופעה או המסיבה הבאה שלך</p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.length > 0 ? (
          events.map(event => (
            <EventCard 
              key={event._id} 
              event={event} 
              onBuy={handleBuyTicket} 
            />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 text-xl">אין אירועים זמינים כרגע 😕</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
