import axios from "axios";


async function APIReadProfile(id) {
    try {
        const url = import.meta.env.VITE_AUTHENTICATION_API_LOCATION + "account/" + id + "/";
        const response = await axios.get(url);
        const data = response.data;

        return {
            id: data.id,
            email: data.email,
            name: data.name,
            surname: data.surname
        };

    } catch (error) {
        return error;
    }
}

export default APIReadProfile;