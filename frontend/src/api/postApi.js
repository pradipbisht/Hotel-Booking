import api from "./axios";

export const postApi = {
  // createPost
  createHotel: async (hotelData) => {
    const response = await api.post("/post/create-post", hotelData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
  // getAllPosts
  getAllHotels: async () => {
    const response = await api.get("/post/get-all");
    return response.data;
  },
  // getSinglePost
  getSingleHotel: async (id) => {
    const response = await api.get(`/post/${id}`);
    return response.data;
  },
  // updatePost
  updatePost: async (id, hotelData) => {
    const response = await api.put(`/post/${id}`, hotelData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
  // deletePost
  deletePost: async (id) => {
    const response = await api.delete(`/post/${id}`);
    return response.data;
  },
};
