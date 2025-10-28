import { useState, useEffect } from "react";

import { useNavigate } from "react-router";

import APIEditProfile from "../external/editProfile";
import APIReadProfile from "../external/readProfile";



const EditProfilePage = () => {

    const navigate = useNavigate();

    
    const authToken = localStorage.getItem("auth_token");
    const accountId = localStorage.getItem("account_id");

    // Если пользователь не авторизован
    // выполняем редирект на страницу логина
    if (authToken === null) {
        navigate("/login/");
        return;
    }

    const [profile, setProfile] = useState({ // Состояние объекта данных профиля
        id: '',
        email: '',
        name: '',
        surname: ''
    });

    const [email, setEmail] = useState(profile.email);
    const [name, setName] = useState(profile.name);
    const [surname, setSurname] = useState(profile.surname);


    // Фетчим данные профиля
    useEffect(() => {
        const fetchProfile = async () => {
            const data = await APIReadProfile(accountId);
            setProfile(data);
            // Синхронизируем локальные состояния с полученными данными
            setEmail(data.email);
            setName(data.name);
            setSurname(data.surname);
        };

        fetchProfile();
    }, [accountId]); 

    

    const handleEmailChange = e => setEmail(e.target.value);
    const handleNameChange = e => setName(e.target.value);
    const handleSurnameChange = e => setSurname(e.target.value);

    const handleSubmit = async e => {
        e.preventDefault();

        const data = {
            email: email,
            name: name,
            surname: surname
        };

        const response = await APIEditProfile(accountId, data, authToken);
        if (response.status == 202) {
            alert("Данные были изменены");
            setTimeout(() => {
                navigate("/");
            }, 1000)
        } else {
            alert("Ошибка");
        }
    }



    return (
        <form onSubmit={handleSubmit} action=".">
            <h1>Измените данные о себе</h1>

            <p>
                <input type="email" onChange={handleEmailChange} value={email} placeholder="Эл. почта" />
            </p>

            <p>
                <input type="text" onChange={handleNameChange} value={name} placeholder="Имя" />
            </p>

            <p>
                <input type="text" onChange={handleSurnameChange} value={surname} placeholder="Фамилия" />
            </p>

            <p>
                <button type="submit">Изменить</button>
            </p>

        </form>
    )

}


export default EditProfilePage;