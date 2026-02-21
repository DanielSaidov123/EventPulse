import express from "express";
import { buyTicket, createEvent, getAllEvents, getEventById, getMyTickets } from "../controllers/eventController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.get('/event/my-tickets', protect, getMyTickets);
router.get('/event', getAllEvents); 
router.get('/event/:id', getEventById);

router.post('/event', protect, authorize('admin','organizer'), createEvent);
router.post('/event/buy', protect, buyTicket);
export default router; 
