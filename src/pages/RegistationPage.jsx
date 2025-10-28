
import { useState } from "react"

import { useNavigate } from "react-router";

import PasswordValidation from "../utils/passwordValidation";

import APIRegistration from "../external/registration";


const RegistrationPage = ()=> {

    const [email, setEmail] = useState("");

    const [password1, setPassword1] = useState("");
    const [password2, setPassword2] = useState("");

    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");

    const navigate = useNavigate(); 
    

    const handleEmailChange = e => setEmail(e.target.value);

    const handlePassword1Change = e => setPassword1(e.target.value);
    const handlePassword2Change = e => setPassword2(e.target.value);

    const handleNameChange = e => setName(e.target.value);
    const handleSurnameChange = e => setSurname(e.target.value);

    const handleSubmit = async e => {
        /* Обработчик отправки формы */
        e.preventDefault();
        const isValidated = PasswordValidation(password1, password2);
        const user_data = {
            email: email,
            password: password1, 
            name: name,
            surname: surname,
        };
        if (isValidated) {
            const response = await APIRegistration(user_data);
            if (response.status === 201) {
                alert(response.data.msg);
                setTimeout(() => {
                    navigate('/login/');
                }, 2000);
            } else {
                alert("Не получилось зарегистрироваться");
            }   
        }
        else {
            alert("Пароли не совпадают");
        }

    }

    return (
        <form onSubmit={handleSubmit} action="">
            <h1>Регистрация</h1>
            <p>
                <input required type="email" onChange={handleEmailChange} placeholder="Эл. почта"/>
            </p>
            <p>
                <input required type="password" onChange={handlePassword1Change} placeholder="Пароль"/>
            </p>
            <p>
                <input required type="password" onChange={handlePassword2Change} placeholder="Пароль(повторите)"/>
            </p>
            <p>
                <input required type="text" onChange={handleNameChange} placeholder="Ваше имя"/>
            </p>
            <p>
                <input required type="text" onChange={handleSurnameChange} placeholder="Ваша фамилия"/>
            </p>
            <p>
                <button required type="submit">Зарегистрироваться</button>
            </p>
        </form>
    )


}

export default RegistrationPage;