import axios from "axios";

const APIRegistration = (user_data) => {
  const url = import.meta.env.VITE_AUTHENTICATION_API_LOCATION + "register/";
  const data = {
      user_data
  };

  return axios.post(url, data, {'Content-Type': 'application/json'})    
  .then(response => {
    return response;
  })
  .catch(error => {
    return error.response;
  });
};


export default APIRegistration;