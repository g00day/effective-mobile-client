import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import App from './App.jsx'

import LoginPage from "./pages/LoginPage.jsx"
import RegistrationPage from './pages/RegistationPage.jsx';
import EditProfilePage from "./pages/EditProfilePage.jsx";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="registration/" element={<RegistrationPage />}/>
      <Route path="login/" element={<LoginPage />}/>
      <Route path="edit-profile/" element={<EditProfilePage />}/>
    </Routes>
  </BrowserRouter>,
)
