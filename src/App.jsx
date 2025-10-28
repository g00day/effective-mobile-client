import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { Link } from 'react-router';

import ReadProfile from './external/readProfile';
import DeleteProfile from "./external/deleteProfile";

function App() {

  let token = localStorage.getItem("auth_token");
  let accountId = localStorage.getItem("account_id");

  let accessibility = token !== null;

  const [profile, setProfile] = useState({
    id: '',
    email: '',
    name: '',
    surname: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await ReadProfile(accountId);
      setProfile(data);
    };

    fetchProfile();
  }, []); 


  async function handleDelete(e) {
    e.preventDefault();

    const response = await DeleteProfile(accountId, token);
    if (response.status == 200) {
      alert("Вы удалили ваш профиль");
      localStorage.clear();
      window.location.reload();
    } else{
      alert("Ошибка при удалении профиля");
    }
  }

  function handleLogOut(e) {

      localStorage.clear()
      window.location.reload();

  }


  if (accessibility) {
      return (
        <>
          <h1>У вас есть доступ в ресурс</h1>
          {profile.id} {profile.email} {profile.name} {profile.surname}
          <p>
            <Link to="/edit-profile/">Изменить данные профиля</Link>
          </p>
          <p>
            <button onClick={handleLogOut}>Выйти</button>
          </p>
          <p>
            <button onClick={handleDelete}>Удалить профиль</button>
          </p>
        </>
      )
  } else {
    return (
      <> 
        <h1>Отказано в доступе</h1>
        <p>
          <Link to="/login/">Войти</Link>
        </p>
        <p>
          <Link to="/registration/">Регистрация</Link>
        </p>
      </>
    )
  }

}

export default App
