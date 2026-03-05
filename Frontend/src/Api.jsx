import axios from 'axios';

export const Api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Automatically attach token to every request
Api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
export const SetAuthToken = (token) => {
  if (token) {
    Api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete Api.defaults.headers.common["Authorization"];
  }
};

export const Register = async (userData) => {
  try {
    const response = await Api.post('/user/register', userData);    
    return response.data;
  } catch (error) {
    throw error.response.data;
  } 
};

export const Login = async (credentials) => {
  try {
    const response = await Api.post('/user/login', credentials);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const GetUserProfile = async () => {
  try {
    const response = await Api.get('/user/profile');
    return response.data;
  } catch (error) {
    throw error.response.data;
  } 
};
export const Getprofileuser = async () => {
    try {
        const response = await Api.get('/user/profile');
        return response.data;
    } catch (error) {
        throw error.response.data;
    }   

};
// MOVIE UPLOAD (poster + video)
export const UploadMovie = async (movieData) => {
  try {
    const response = await Api.post(
      "/film/upload-movie",
      movieData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};