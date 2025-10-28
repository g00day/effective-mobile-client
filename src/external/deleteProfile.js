import axios from "axios";


const APIDeleteProfile = async (id, JWToken) => {
    try {
        const url = import.meta.env.VITE_AUTHENTICATION_API_LOCATION + "account/" + id + "/";
        const response = await axios.delete(url, {headers: {
            'Authorization': JWToken
        }});

        return response;

    } catch (error) {
        return error;
    }
}

export default APIDeleteProfile;