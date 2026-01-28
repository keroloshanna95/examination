import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignupForm() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const checkValidation = () => {
    let newErrors = {};
    if (!data.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!data.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!data.email.trim()) newErrors.email = "Email is required";
    else if (!data.email.includes("@")) newErrors.email = "Email is invalid";
    if (!data.password.trim()) newErrors.password = "Password is required";
    else if (data.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!checkValidation()) return;

    try {
      const payload = {
        DoctorID: 0,
        DoctorName: "",
        DoctorEmail: "",
        DoctorPassword: "",
        IsDoctor: false,
        PatientID: Date.now(),
        PatientFristName: data.firstName,
        PatientLastName: data.lastName,
        PatientEmail: data.email,
        PatientPassword: data.password,
        PatientAge: 0,
        PatientHeight: 0,
        PatientWeight: 0,
        Appointments: [],
        ShiftTime: "",
        Price: 0,
        Departments: "",
      };

      const res = await fetch(
        "https://69361838fa8e704dafbfa42a.mockapi.io/Users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const createdUser = await res.json();
      navigate("/profile", { state: createdUser });
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#dee1e7] flex items-center justify-center p-6">
      <div className="flex max-w-4xl w-full bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage: "url('Form.jfif')",
          }}
        ></div>

        <div className="max-w-md w-full p-8">
          <div className="bg-white rounded-2xl p-8">
            <h2 className="text-center text-xl font-semibold">
              Create an account
            </h2>
            <p className="text-center text-sm text-gray-400 mt-1">
              Please enter your details to register
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <label className="block">
                <div className="flex items-center justify-between text-sm font-medium text-gray-700 mb-1">
                  Frist Name <span className="text-red-500">*</span>
                </div>
                <input
                  type="text"
                  name="firstName"
                  value={data.firstName}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none"
                  placeholder="Enter first name"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm">{errors.firstName}</p>
                )}
              </label>

              <label className="block">
                <div className="flex items-center justify-between text-sm font-medium text-gray-700 mb-1">
                  Last Name <span className="text-red-500">*</span>
                </div>
                <input
                  type="text"
                  name="lastName"
                  value={data.lastName}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none"
                  placeholder="Enter last name"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm">{errors.lastName}</p>
                )}
              </label>

              <label className="block">
                <div className="flex items-center justify-between text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </div>
                <input
                  type="email"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none"
                  placeholder="Enter email"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </label>

              <label className="block">
                <div className="flex items-center justify-between text-sm font-medium text-gray-700 mb-1">
                  Password <span className="text-red-500">*</span>
                </div>
                <input
                  type="password"
                  name="password"
                  value={data.password}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none"
                  placeholder="Enter password"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">{errors.password}</p>
                )}
              </label>

              <button
                type="submit"
                className="w-full mt-2 rounded-full py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-medium shadow-md"
              >
                Create account
              </button>

              <p className="text-center text-sm text-gray-400 mt-3">
                Already have an account?
                <Link to="/login" className="text-violet-500 font-medium ml-1">
                  Log in
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
