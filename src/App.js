import { Routes, Route } from "react-router-dom";
import "./App.css";
import SignupForm from "./LogIn&SignUp/SignUpForm";
import LogInForm from "./LogIn&SignUp/LogInForm";
import Profile from './patient/profile'
import Appointments from "./doctor/appointments";
import AddAppointment from "./patient/BockNewAppointmen"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" exact element={<SignupForm />} />
        <Route path="/login" exact element={<LogInForm />} />
        <Route path="/profile" exact element={<Profile/>} />
        <Route path="/appointments" exact element={<Appointments/>} />
        <Route path="/appointments" exact element={<Appointments/>} />
        <Route path="/add-appointment" exact element={<AddAppointment/>} />
      </Routes>
    </>
  );
}

export default App;
