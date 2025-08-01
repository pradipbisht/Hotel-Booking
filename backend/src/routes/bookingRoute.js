import express from "express";
import {
  createBooking,
  createPaymentIntent,
  getBookings,
  updateAvailability,
} from "../controllers/bookingController.js";
import { isAdmin, verifyToken } from "../middleware/authenticate.js";

const router = express.Router();

// test
router.get("/", (req, res) => {
  res.send("Booking route is working");
});

router.post("/create-booking", verifyToken, createBooking);
router.get("/all-bookings", verifyToken, isAdmin, getBookings);
router.patch("/update-availability", updateAvailability);
router.post("/create-payment-intent", verifyToken, createPaymentIntent);
export default router;
