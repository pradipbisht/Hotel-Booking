import api from "./axios";

export const authApi = {
  register: async (userdata) => {
    const response = await api.post("/auth/register", userdata);
    return response.data;
  },
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },
  checkAuth: async () => {
    const response = await api.get("/auth/user-auth");
    return response.data;
  },
  checkAdmin: async () => {
    const response = await api.get("/auth/is-admin");
    return response.data;
  },

  // Admin-specific methods
  getSingleUser: async (id) => {
    const response = await api.get(`/auth/single/${id}`);
    return response.data;
  },
  deleteUser: async (id) => {
    const response = await api.delete(`/auth/delete/${id}`);
    return response.data;
  },
  updateUser: async (id, userData) => {
    const response = await api.put(`/auth/update/${id}`, userData);
    return response.data;
  },
  getAllUsers: async () => {
    const response = await api.get("/auth/all");
    return response.data;
  },
};
