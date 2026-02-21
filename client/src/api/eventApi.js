import api from './axios.js';


// --- אימות (Auth) ---
export const loginUser = (data) => api.post('/auth/login', data);
export const registerUser = (data) => api.post('/auth/register', data);

// --- אירועים (Events) ---
// הבאת כל האירועים
export const fetchAllEvents = () => api.get('/event');

// הבאת אירוע בודד לפי ID
export const fetchEventById = (id) => api.get(`/event/${id}`);

// יצירת אירוע חדש (רק למארגן/אדמין)
export const createNewEvent = (eventData) => api.post('/event', eventData);

// --- כרטיסים (Tickets) ---
// רכישת כרטיס
export const buyTicketApi = (eventId) => api.post('/event/buy', { eventId });

// הבאת הכרטיסים של המשתמש המחובר
export const fetchMyTickets = () => api.get('/event/my-tickets');