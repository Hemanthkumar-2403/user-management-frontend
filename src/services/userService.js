import axios from "axios";

const API_URL = "https://user-management-backend-i8or.onrender.com/api/users";
export async function fetchUsers() {
  const res = await axios.get(API_URL);
  return res.data;
}

export async function createUser(user) {
  const res = await axios.post(API_URL, user);
  return res.data;
}

export async function deleteUser(id) {
  await axios.delete(`${API_URL}/${id}`);
}
