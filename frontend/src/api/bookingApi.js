import api from "./axios";

const bookingApi = {
  // 1. Create Stripe Payment Intent
  createPaymentIntent: async (paymentData) => {
    const response = await api.post(
      "/booking/create-payment-intent",
      paymentData
    );
    return response.data;
  },

  // 2. Finalize booking after payment
  createBooking: async (bookingData) => {
    const response = await api.post("/booking/create-booking", bookingData);
    return response.data;
  },

  getAllBookings: async () => {
    const response = await api.get("/booking/all-bookings");
    return response.data;
  },

  updateAvailability: async ({ postId, isAvailable }) => {
    const response = await api.patch("/booking/update-availability", {
      postId,
      isAvailable,
    });
    return response.data;
  },
};

export default bookingApi;
