import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LogInForm() {
  const navigate = useNavigate();

  const [role, setRole] = useState("patient");
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const checkValidation = () => {
    let newErrors = {};

    if (!data.email.trim()) newErrors.email = "Email is required";
    else if (!data.email.includes("@")) newErrors.email = "Email is invalid";

    if (!data.password.trim()) newErrors.password = "Password is required";
    else if (data.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");

    if (!checkValidation()) return;

    try {
      const url =
        role === "doctor"
          ? `https://69361838fa8e704dafbfa42a.mockapi.io/Users?IsDoctor=true`
          : `https://69361838fa8e704dafbfa42a.mockapi.io/Users?IsDoctor=false`;

      const response = await fetch(url);
      const users = await response.json();

      const foundUser = users.find((user) => {
        if (role === "doctor") {
          return (
            user.DoctorEmail.toLowerCase() === data.email.toLowerCase() &&
            user.DoctorPassword === data.password
          );
        } else {
          return (
            console.log("user.DoctorEmail"),
            user.PatientEmail.toLowerCase() === data.email.toLowerCase() &&
              user.PatientPassword === data.password
          );
        }
      });

      if (!foundUser) {
        setLoginError("Invalid email or password");
        return;
      }

      if (role === "patient") {
        navigate("/profile", { state: foundUser });
      } else if (role === "doctor") {
        navigate("/appointments");
      }

      setData({ email: "", password: "" });
      setErrors({});
    } catch (error) {
      console.error("Fetch error:", error);
      setLoginError("Something went wrong, try again!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br bg-[#dee1e7] flex items-center justify-center p-6">
      <div className="flex max-w-4xl w-full bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Left side image */}
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage: "url('LogIn.jfif')",
          }}
        ></div>

        {/* Login Card */}
        <div className="max-w-md w-full p-8">
          <div className="bg-white rounded-2xl p-8">
            <h2 className="text-center text-xl font-semibold mb-4">Log In</h2>
            <p className="text-center text-sm text-gray-400 mb-6">
              Enter your email and password
            </p>

            <div className="flex mb-6 border rounded-lg overflow-hidden">
              <button
                type="button"
                className={`w-1/2 py-2 font-medium transition-all duration-200 transform ${
                  role === "patient"
                    ? "bg-violet-500 text-white scale-105"
                    : "bg-gray-100 text-gray-700 hover:scale-105 hover:bg-gray-200"
                }`}
                onClick={() => setRole("patient")}
              >
                Patient
              </button>
              <button
                type="button"
                className={`w-1/2 py-2 font-medium transition-all duration-200 transform ${
                  role === "doctor"
                    ? "bg-violet-500 text-white scale-105"
                    : "bg-gray-100 text-gray-700 hover:scale-105 hover:bg-gray-200"
                }`}
                onClick={() => setRole("doctor")}
              >
                Doctor
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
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
                  <p className="text-red-500 text-sm mt-1 text-center">
                    {errors.email}
                  </p>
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
                  <p className="text-red-500 text-sm mt-1 text-center">
                    {errors.password}
                  </p>
                )}
              </label>

              {loginError && (
                <p className="text-red-500 text-center text-sm">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full mt-2 rounded-full py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-medium shadow-md"
              >
                Log In
              </button>

              <div className="flex items-center my-2">
                <div className="flex-1 h-px bg-gray-200"></div>
                <div className="px-3 text-xs text-gray-400">or</div>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>

              <p className="text-center text-sm text-gray-400 mt-3">
                Do have an account?
                <Link to="/" className="text-violet-500 font-medium ml-1">
                  Sign up
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
