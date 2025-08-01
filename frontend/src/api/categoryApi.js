import api from "./axios";

export const categoryApi = {
  // create category
  createCategory: async (categoryApiData) => {
    const response = await api.post("/category/add", categoryApiData);
    return response.data;
  },
  //   getall categories
  getAllCategory: async () => {
    const response = await api.get("/category/getall");
    return response.data;
  },
};

// export default categoryApi;
