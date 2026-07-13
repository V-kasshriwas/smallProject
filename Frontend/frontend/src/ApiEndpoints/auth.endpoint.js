const BASE_URL = "http://localhost:3000/api/users";

export const AuthEndpoints = {
  register: `${BASE_URL}/register`,
  login: `${BASE_URL}/login`,
  profile: `${BASE_URL}/profile`,
  updateUser: `${BASE_URL}/updateUser`,
  deleteUser: `${BASE_URL}/deleteUser`,
};
