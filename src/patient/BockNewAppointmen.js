import { useState, useEffect } from "react";

export default function AppointmentsBooking() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ shift: "", department: "" });
  const [showPopup, setShowPopup] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    fetch("https://69361838fa8e704dafbfa42a.mockapi.io/Users?IsDoctor=true")
      .then((res) => res.json())
      .then((data) => {
        const initialized = data.map((doc) => ({
          ...doc,
          Appointments: doc.Appointments.length ? doc.Appointments : [],
          image: "https://via.placeholder.com/150", // صورة افتراضية
        }));
        setDoctors(initialized);
      })
      .catch((err) => console.log(err));
  }, []);

  // فلترة + بحث
  const filteredDoctors = doctors.filter((doc) => {
    const matchName = doc.DoctorName.toLowerCase().includes(
      search.toLowerCase()
    );
    const matchDept = filters.department
      ? doc.Departments === filters.department
      : true;
    const matchShift = filters.shift ? doc.ShiftTime === filters.shift : true;
    return matchName && matchDept && matchShift;
  });

  const handleBookClick = (doc) => {
    setSelectedDoctor(doc);
    setShowPopup(true);
  };

  const handleSlotBooking = (slotTime) => {
    if (!selectedDoctor) return;

    setDoctors((prev) =>
      prev.map((doc) => {
        if (doc.DoctorID !== selectedDoctor.DoctorID) return doc;
        return {
          ...doc,
          Appointments: doc.Appointments.map((slot) =>
            slot.time === slotTime && slot.available
              ? { ...slot, available: false }
              : slot
          ),
        };
      })
    );

    setShowPopup(false);
    alert(`Appointment booked successfully at ${slotTime}!`);
  };

  return (
    <div className="min-h-screen bg-[#dee1e7] flex">
      {/* Sidebar */}
      <aside className="w-72 p-6 bg-white shadow-md border-r">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Filters</h2>
        <div className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Department
            </label>
            <select
              className="w-full border rounded p-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
              value={filters.department}
              onChange={(e) =>
                setFilters({ ...filters, department: e.target.value })
              }
            >
              <option value="">All</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Oncology">Oncology</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Psychiatry">Psychiatry</option>
              <option value="Emergency medicine">Emergency medicine</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Shift
            </label>
            <select
              className="w-full border rounded p-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
              value={filters.shift}
              onChange={(e) =>
                setFilters({ ...filters, shift: e.target.value })
              }
            >
              <option value="">All</option>
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
            </select>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <input
          type="text"
          placeholder="Search doctor..."
          className="w-full mb-8 border rounded-3xl p-3 focus:outline-none focus:ring-2 focus:ring-violet-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.DoctorID}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-5 flex flex-col items-center"
            >
              <img
                src="Doctor.jfif"
                alt={doc.DoctorName}
                className="w-32 h-32 rounded-full mb-4 object-cover shadow-md"
              />
              <h3 className="font-bold text-lg text-gray-800">
                {doc.DoctorName}
              </h3>
              <p className="text-gray-500 mb-1">{doc.Departments}</p>
              <p className="text-gray-500 mb-3">Shift: {doc.ShiftTime}</p>

              <button
                className="mt-auto w-full py-2 bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-full hover:from-violet-600 hover:to-indigo-600 transition"
                onClick={() => handleBookClick(doc)}
              >
                Book
              </button>
            </div>
          ))}

          {/* Popup */}
          {showPopup && selectedDoctor && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-96 max-h-[80vh] overflow-y-auto shadow-lg">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  {selectedDoctor.DoctorName}
                </h3>
                <p className="mb-3 text-gray-600">
                  Shift: {selectedDoctor.ShiftTime} | Department:{" "}
                  {selectedDoctor.Departments}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedDoctor.Appointments.filter((slot) => slot.available)
                    .length === 0 ? (
                    <p className="text-red-600 font-bold text-center">No available Appointments</p>
                  ) : (
                    selectedDoctor.Appointments.filter(
                      (slot) => slot.available
                    ).map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => handleSlotBooking(slot.time)}
                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                      >
                        {slot.time}
                      </button>
                    ))
                  )}
                </div>
                <div className="flex justify-center">
                  <button
                    className="mt-5 w-32 py-2 bg-red-500 rounded hover:bg-red-600 transition"
                    onClick={() => setShowPopup(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
