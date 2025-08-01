import express from "express";
import {
  createCheckoutSession,
  verifyPayment,
  handleStripeWebhook,
  getUserBookings,
  cancelBooking,
} from "../controllers/paymentController.js";
import { authenticate } from "../middleware/authenticate.js";

const router = express.Router();

// Create checkout session (protected route)
router.post("/create-checkout-session", authenticate, createCheckoutSession);

// Verify payment success (protected route)
router.get("/verify-payment/:sessionId", authenticate, verifyPayment);

// Get user bookings (protected route)
router.get("/bookings", authenticate, getUserBookings);

// Cancel booking (protected route)
router.put("/cancel-booking/:bookingId", authenticate, cancelBooking);

// Stripe webhook (no authentication needed)
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  handleStripeWebhook
);

export default router;
