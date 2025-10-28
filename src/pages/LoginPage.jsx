import { useState } from "react"

import { useNavigate } from "react-router";

import APIAuthentication from "../external/authentication";


const LoginPage = ()=> {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate(); 

    const handleEmailChange = e => setEmail(e.target.value);
    const handlePasswordChange = e => setPassword(e.target.value);


    const handleSubmit = async e => {

        e.preventDefault();
        const auth_data = {
            email: email,
            password: password, 
        };
        const response = await APIAuthentication(auth_data);
        console.log(response.data);
        if (response.status === 200) {
            alert("Вы вошли!");

            // Достаем токен аутентификации
            // и сохраняем его в локальном хранилище
            let authToken = response.data["token"];
            let id = response.data["id"];

            localStorage.setItem('auth_token', authToken);
            localStorage.setItem('account_id', id);


            setTimeout(() => {
                navigate('/');
            }, 1000);

        } else {
            alert("у вас не получилось войти");
        }   

    }

    return (
        <form onSubmit={handleSubmit} action="">
            <h1>Войдите</h1>
            <p>
                <input required type="email" onChange={handleEmailChange} placeholder="Эл. почта"/>
            </p>
            <p>
                <input required type="password" onChange={handlePasswordChange} placeholder="Пароль"/>
            </p>
            <p>
                <button required type="submit">Войти</button>
            </p>
        </form>
    )


}

export default LoginPage;