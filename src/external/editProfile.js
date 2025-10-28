import axios from "axios";

const APIEditProfile = (id, data, JWToken) => {
    const url = import.meta.env.VITE_AUTHENTICATION_API_LOCATION + "account/" + id + "/";

    return axios.put(url, data, {headers: {
        "Authorization": JWToken
    }})    
    .then(response => {
    return response;
    })
    .catch(error => {
    return error.response;
    });
}

export default APIEditProfile;