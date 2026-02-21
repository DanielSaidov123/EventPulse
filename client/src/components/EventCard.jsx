import React from "react";

const EventCard = ({ event, onBuy }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
      <img
        src={event.image || "https://via.placeholder.com"}
        alt={event.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            ₪{event.price}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="flex items-center text-gray-500 text-xs mb-4">
          <span className="ml-2">
            📅 {new Date(event.date).toLocaleDateString("he-IL")}
          </span>
          <span>{event.location.address}</span>
        </div>

        <button
          onClick={() => onBuy(event._id)}
          className="w-full bg-slate-900 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
        >
          קנה כרטיס עכשיו
        </button>
      </div>
    </div>
  );
};

export default EventCard;
