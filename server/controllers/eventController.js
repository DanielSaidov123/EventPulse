import { ObjectId } from "mongodb";
import { getEventsCollection, getTicketsCollection } from "../config/db.js";

export const createEvent = async (req, res) => {
  try {
    const { title, description, date, location, totalTickets, price } =
      req.body;
    if (!title || !date || !totalTickets) {
      return res
        .status(400)
        .json({ message: "חובה למלא כותרת, תאריך וכמות כרטיסים" });
    }

    const events = getEventsCollection();

    const newEvent = {
      title,
      description,
      date: new Date(date),
      location, // מצפים ל: { address: String, lat: Number, lng: Number }
      totalTickets: Number(totalTickets),
      availableTickets: Number(totalTickets),
      price: Number(price),
      organizerId: new ObjectId(req.user.id), // לקיחת ה-ID מהטוקן של המשתמש המחובר
      createdAt: new Date(),
    };
    const result = await events.insertOne(newEvent);

    res.status(201).json({
      message: "האירוע נוצר בהצלחה!",
      eventId: result.insertedId,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "שגיאה ביצירת אירוע", error: error.message });
  }
};


export const getAllEvents = async (req, res) => {
  try {
    const events = getEventsCollection();
    
    // מביא את כל האירועים ומסדר אותם מהחדש ביותר לישן
    const allEvents = await events.find().sort({ createdAt: -1 }).toArray();
    
    res.json(allEvents);
  } catch (error) {
    res.status(500).json({ message: "שגיאה בטעינת האירועים", error: error.message });
  }
};



export const getEventById = async (req, res) => {
  try {
    const { id } = req.params; // לוקח את ה-ID מהכתובת (URL)
    const events = getEventsCollection();

    const event = await events.findOne({ _id: new ObjectId(id) });

    if (!event) {
      return res.status(404).json({ message: "אירוע לא נמצא" });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "שגיאה בטעינת האירוע", error: error.message });
  }
};



export const buyTicket = async (req, res) => {
  try {
    const { eventId } = req.body;
    const userId = req.user.id; // מגיע מהטוקן (protect)

    const events = getEventsCollection();
    const tickets = getTicketsCollection();

    // 1. מציאת האירוע ובדיקה אם נשארו כרטיסים
    const event = await events.findOne({ _id: new ObjectId(eventId) });

    if (!event) {
      return res.status(404).json({ message: "האירוע לא נמצא" });
    }

    if (event.availableTickets <= 0) {
      return res.status(400).json({ message: "אזלו הכרטיסים לאירוע זה" });
    }

    // 2. עדכון המלאי באירוע (מורידים 1)
    await events.updateOne(
      { _id: new ObjectId(eventId) },
      { $inc: { availableTickets: -1 } } // פקודה של מונגו להורדת ערך מספרי
    );

    // 3. יצירת הכרטיס למשתמש
    const newTicket = {
      eventId: new ObjectId(eventId),
      userId: new ObjectId(userId),
      purchaseDate: new Date(),
      status: 'confirmed'
    };

    const result = await tickets.insertOne(newTicket);

    res.status(201).json({
      message: "הכרטיס נרכש בהצלחה!",
      ticketId: result.insertedId
    });

  } catch (error) {
    res.status(500).json({ message: "שגיאה ברכישת הכרטיס", error: error.message });
  }
};


export const getMyTickets = async (req, res) => {
  try {
    const userId = req.user.id; // המזהה של המשתמש מהטוקן
    const tickets = getTicketsCollection();

    // מחפשים את כל הכרטיסים ששדה ה-userId שלהם שווה ל-ID של המשתמש הנוכחי
    const myTickets = await tickets.find({ userId: new ObjectId(userId) }).toArray();

    if (myTickets.length === 0) {
      return res.status(200).json({ message: "עדיין לא רכשת כרטיסים", tickets: [] });
    }

    res.json(myTickets);
  } catch (error) {
    res.status(500).json({ message: "שגיאה בטעינת הכרטיסים שלך", error: error.message });
  }
};
