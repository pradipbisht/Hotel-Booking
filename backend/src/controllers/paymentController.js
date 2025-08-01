import stripe from "../config/stripe.js";
import Booking from "../models/bookingModel.js";
import Post from "../models/postModel.js";
import Auth from "../models/authModel.js";

// Create Stripe Checkout Session
export const createCheckoutSession = async (req, res) => {
  try {
    const { postId, checkInDate, checkOutDate, guests } = req.body;
    const userId = req.user.id; // From authentication middleware

    // Validate required fields
    if (!postId || !checkInDate || !checkOutDate || !guests) {
      return res.status(400).json({
        success: false,
        message: "All booking details are required",
      });
    }

    // Find the hotel post
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    // Calculate total amount (price per night * number of nights)
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const totalAmount = post.price * nights;

    // Create booking record
    const booking = new Booking({
      user: userId,
      post: postId,
      bookingDate: checkIn,
      checkoutDate: checkOut,
      guests: guests,
      totalAmount: totalAmount,
      status: "pending",
      paymentStatus: "unpaid",
    });

    await booking.save();

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: post.title,
              description: `${nights} night(s) at ${post.hotelLocation}`,
              images: post.images ? [post.images[0]] : [],
            },
            unit_amount: totalAmount * 100, // Stripe uses cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/booking-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/booking-cancelled`,
      metadata: {
        bookingId: booking._id.toString(),
        userId: userId,
        postId: postId,
      },
    });

    // Update booking with session ID
    booking.stripeSessionId = session.id;
    await booking.save();

    res.status(200).json({
      success: true,
      sessionId: session.id,
      url: session.url,
      booking: booking,
    });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create checkout session",
    });
  }
};

// Verify payment success
export const verifyPayment = async (req, res) => {
  try {
    const { sessionId } = req.params;

    // Retrieve the session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      // Update booking status
      const booking = await Booking.findById(session.metadata.bookingId);
      if (booking) {
        booking.paymentStatus = "paid";
        booking.status = "completed";
        booking.stripePaymentIntentId = session.payment_intent;
        await booking.save();

        // Populate booking details for response
        await booking.populate(["user", "post"]);

        res.status(200).json({
          success: true,
          message: "Payment verified successfully",
          booking: booking,
        });
      } else {
        res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }
    } else {
      res.status(400).json({
        success: false,
        message: "Payment not completed",
      });
    }
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({
      success: false,
      message: "Failed to verify payment",
    });
  }
};

// Webhook handler for Stripe events
export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object;

      // Update booking status
      const booking = await Booking.findById(session.metadata.bookingId);
      if (booking) {
        booking.paymentStatus = "paid";
        booking.status = "completed";
        booking.stripePaymentIntentId = session.payment_intent;
        await booking.save();
      }
      break;

    case "payment_intent.payment_failed":
      const failedPayment = event.data.object;
      // Handle failed payment
      console.log("Payment failed:", failedPayment.id);
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
};

// Get all bookings for a user
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;

    const bookings = await Booking.find({ user: userId })
      .populate("post")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings: bookings,
    });
  } catch (error) {
    console.error("Error fetching user bookings:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

// Cancel booking and refund
export const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const userId = req.user.id;

    const booking = await Booking.findOne({ _id: bookingId, user: userId });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking already cancelled",
      });
    }

    // Process refund if payment was made
    if (booking.paymentStatus === "paid" && booking.stripePaymentIntentId) {
      await stripe.refunds.create({
        payment_intent: booking.stripePaymentIntentId,
      });
      booking.paymentStatus = "refunded";
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking: booking,
    });
  } catch (error) {
    console.error("Error cancelling booking:", error);
    res.status(500).json({
      success: false,
      message: "Failed to cancel booking",
    });
  }
};
