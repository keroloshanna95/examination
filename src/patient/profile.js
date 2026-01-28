import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaUser, FaCalendarAlt, FaPlus } from "react-icons/fa";

export default function Profile() {
  const location = useLocation();
  const userFromState = location.state;

  const navigate = useNavigate();
  const [view, setView] = useState("user");
  const [userData, setUserData] = useState(null);
  const [appointments, setAppointments] = useState([]);


  useEffect(() => {
    if (userFromState) {
      setUserData(userFromState);
    } else {
      // Default fetch first patient
      fetch("https://69361838fa8e704dafbfa42a.mockapi.io/Users/1")
        .then((res) => res.json())
        .then((data) => setUserData(data));
    }
  }, [userFromState]);


  useEffect(() => {
    if (!userData) return;
    setAppointments(userData.Appointments || []);
  }, [userData]);

  if (!userData)
    return (
      <div className="w-full h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  return (
    <div className="flex w-full h-screen justify-center items-center bg-[#dee1e7]">
      <div className="w-[1200px] h-[650px] flex border border-gray-500 shadow-xl rounded-lg overflow-hidden">
        <div
          style={{
            backgroundImage: "url('/Profile.jpg')",
            width: "500px",
            height: "650px",
            backgroundSize: "cover",
            backgroundPosition: "center",
            flex: "1",
          }}
        ></div>

        <div className="flex-1 p-10 overflow-y-auto bg-white">
          <h1 className="text-2xl font-bold mb-8">
            Welcome, {userData.PatientFristName}
          </h1>

          <div className="flex gap-8 mb-10 justify-center">
            <IconButton
              active={view === "user"}
              onClick={() => setView("user")}
              icon={<FaUser size={38} />}
            />
            <IconButton
              active={view === "appointments"}
              onClick={() => setView("appointments")}
              icon={<FaCalendarAlt size={38} />}
            />
          </div>

          {view === "user" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold mb-4">
                Patient Information
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <Info label="First Name" value={userData.PatientFristName} />
                <Info label="Last Name" value={userData.PatientLastName} />
                <Info label="Email" value={userData.PatientEmail} />
                <Info label="Age" value={userData.PatientAge || "—"} />
                <Info label="Height" value={userData.PatientHeight || "—"} />
                <Info label="Weight" value={userData.PatientWeight || "—"} />
              </div>
            </div>
          )}

          {view === "appointments" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Your Appointments</h2>
                <button
                  onClick={() => navigate("/add-appointment")}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg"
                >
                  <FaPlus /> Add
                </button>
              </div>
              {appointments.map((a, index) => (
                <div
                  key={index}
                  className="p-5 border rounded-lg bg-white shadow-sm flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-lg">{a.doctor}</p>
                    <p className="text-sm text-gray-500">{a.date}</p>
                  </div>
                  <p
                    className={`font-medium ${
                      a.status === "Done"
                        ? "text-green-600"
                        : a.status === "Waiting"
                        ? "text-orange-500"
                        : "text-blue-600"
                    }`}
                  >
                    {a.status}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function IconButton({ active, onClick, icon }) {
  return (
    <div
      onClick={onClick}
      className={`w-20 h-20 flex items-center justify-center rounded-full cursor-pointer shadow-md border transition-all duration-300 ${
        active
          ? "bg-purple-600 text-white scale-110 border-purple-700"
          : "bg-white text-gray-600 hover:bg-purple-100"
      }`}
    >
      {icon}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="font-medium text-gray-800 border p-3 rounded bg-white shadow-sm">
        {value}
      </span>
    </div>
  );
}
