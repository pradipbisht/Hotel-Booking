import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "Auth",
      required: true,
    },
    post: {
      type: mongoose.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    bookingDate: {
      type: Date,
      required: true,
    },
    // Checkout date for hotel bookings
    checkoutDate: {
      type: Date,
      required: true,
    },
    // Number of guests
    guests: {
      type: Number,
      required: true,
      min: 1,
    },
    // Total amount to be paid
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "cancelled"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid",
    },
    // Stripe payment intent ID
    stripePaymentIntentId: {
      type: String,
    },
    // Stripe session ID for checkout
    stripeSessionId: {
      type: String,
    },
    transactionId: {
      type: String,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
