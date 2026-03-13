import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

function mapDummyUser(u) {
  return {
    id: u.id,
    first_name: u.firstName,
    last_name: u.lastName,
    email: u.email,
    avatar: u.image || null,
  };
}

export async function fetchUserById(id) {
  const { data } = await apiClient.get(`/users/${id}`);
  return mapDummyUser(data);
}

export async function createUser(payload) {
  const body = {
    firstName: payload.first_name,
    lastName: payload.last_name,
    email: payload.email,
  };
  const { data } = await apiClient.post('/users/add', body);
  return mapDummyUser(data);
}

export async function updateUser(id, payload) {
  const body = {
    firstName: payload.first_name,
    lastName: payload.last_name,
    email: payload.email,
  };
  const { data } = await apiClient.put(`/users/${id}`, body);
  console.log('data',data);
  return mapDummyUser(data);
}

export { apiClient };

