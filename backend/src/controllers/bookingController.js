import Stripe from "stripe";
import Post from "../models/postModel.js";
import mongoose from "mongoose";
import Booking from "../models/bookingModel.js";
import jwt from "jsonwebtoken";
import Auth from "../models/authModel.js";

// ✅ Setup Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ Create Payment Intent
const createPaymentIntent = async (req, res) => {
  try {
    const {
      amount,
      currency = "usd",
      description = "Hotel booking",
      customerName,
      customerAddress,
    } = req.body;

    if (!amount || !customerName || !customerAddress) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // cents
      currency,
      description,
      payment_method_types: ["card"],
      shipping: {
        name: customerName,
        address: {
          line1: customerAddress.line1,
          city: customerAddress.city,
          state: customerAddress.state,
          postal_code: customerAddress.postalCode,
          country: customerAddress.country,
        },
      },
    });

    res.status(200).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Error creating payment intent:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create payment intent",
      error: error.message,
    });
  }
};

// ✅ Update Availability Helper
const updateAvailability = async (postId, isAvailable) => {
  if (!mongoose.Types.ObjectId.isValid(postId)) {
    throw new Error("Invalid post ID");
  }

  try {
    const post = await Post.findByIdAndUpdate(
      postId,
      { isAvailable },
      { new: true }
    );
    if (!post) {
      throw new Error("Post not found");
    }
    return post;
  } catch (error) {
    throw new Error("Error updating post availability");
  }
};

// ✅ Create Booking
const createBooking = async (req, res) => {
  try {
    const { token, postId, authId, bookingDate, transactionId } = req.body;

    if (!token || !postId || !authId || !bookingDate || !transactionId) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token.",
      });
    }

    const userId = decoded.id;

    // Check user existence
    const userExists = await Auth.findById(authId);
    if (!userExists) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    // Check post existence
    const postExists = await Post.findOne({ _id: postId, isAvailable: true });
    if (!postExists) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found or not available." });
    }

    // Avoid double booking
    const bookingExists = await Booking.findOne({
      user: userId,
      post: postId,
      bookingDate: new Date(bookingDate),
    });

    if (bookingExists) {
      return res.status(400).json({
        success: false,
        message: "You already have a booking for this date.",
      });
    }

    // Save booking
    const newBooking = new Booking({
      user: userId,
      post: postId,
      bookingDate: new Date(bookingDate),
      status: "pending",
      paymentStatus: "paid",
      transactionId,
    });

    await newBooking.save();

    // Update room availability
    await updateAvailability(postId, false);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: newBooking,
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create booking",
      error: error.message,
    });
  }
};

// ✅ Get All Bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate("user post", "name title");
    res.status(200).json({
      success: true,
      message: "All Bookings List",
      bookings,
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

export { createPaymentIntent, createBooking, getBookings, updateAvailability };
