import axios from "axios";

const APIAuthentication = ( auth_data ) => {
    const url = import.meta.env.VITE_AUTHENTICATION_API_LOCATION + "authentication/";
    const data = {
        auth_data
    };

    return axios.post(url, data, {'Content-Type': 'application/json'})
    .then(response => {
        return response;
    })
    .catch(error => {
        return error.response;
    })
}

export default APIAuthentication;