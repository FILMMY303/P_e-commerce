import axios from "axios";

export const createUserCart = async (token, cart) => {
  // code body
  return axios.post("http://localhost:5001/api/user/cart", cart, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listUserCart = async (token) => {
  // code body
  return axios.get("http://localhost:5001/api/user/cart", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const saveAddress = async (token, address) => {
  // code body
  return axios.post(
    "http://localhost:5001/api/user/address",
    { address },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const saveOrder = async (token, payload) => {
  // code body
  return axios.post("http://localhost:5001/api/user/order", payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getOrders = async (token) => {
  // code body
  return axios.get("http://localhost:5001/api/user/order", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const uploadProof = async (token, image) => {
  return axios.post(
    "http://localhost:5001/api/user/images",
    {
      image,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const createUserProduct = async (token, form) => {
  return axios.post("http://localhost:5001/api/user/product", form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listMyProducts = async (token) => {
  return axios.get("http://localhost:5001/api/user/products", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const updateMyProduct = async (token, id, form) => {
  return axios.put(`http://localhost:5001/api/user/product/${id}`, form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteMyProduct = async (token, id) => {
  return axios.delete(`http://localhost:5001/api/user/product/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const uploadUserProductImage = async (token, image) => {
  return axios.post(
    "http://localhost:5001/api/user/images",
    {
      image,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const removeUserProductImage = async (token, public_id) => {
  return axios.post(
    "http://localhost:5001/api/user/removeimages",
    {
      public_id,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
