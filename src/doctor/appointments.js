
import { FaCalendarAlt, FaUser } from "react-icons/fa";

export default function Appointments() {
  // Test data
  const appointments = [
    {
      date: "2025-01-10",
      time: "10:00 AM",
      patient: "Ahmed Mohamed",
      status: "Done",
    },
    {
      date: "2025-01-10",
      time: "1:00 PM",
      patient: "Sarah Reda",
      status: "Upcoming",
    },
    {
      date: "2025-01-11",
      time: "12:30 PM",
      patient: "Mina Adel",
      status: "Upcoming",
    },
    {
      date: "2025-01-11",
      time: "4:00 PM",
      patient: "Nancy George",
      status: "Cancelled",
    },
    {
      date: "2025-01-12",
      time: "9:00 AM",
      patient: "Peter Samir",
      status: "Done",
    },
  ];

  // group by date
  const grouped = appointments.reduce((acc, item) => {
    if (!acc[item.date]) acc[item.date] = [];
    acc[item.date].push(item);
    return acc;
  }, {});

  return (
    <div className="w-full min-h-screen bg-[#dee1e7] p-10 flex justify-center">
      <div className="w-[1100px] bg-white rounded-xl shadow-lg p-10">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3 text-purple-700">
          <FaCalendarAlt /> Welcome Dr.Michael
        </h1>

        {/* Loop: Each Day */}
        {Object.keys(grouped)
          .sort()
          .map((date) => (
            <div key={date} className="mb-10">
              <h2 className="text-xl font-semibold mb-4 text-purple-600 flex items-center gap-2">
                📅 {formatDate(date)}
              </h2>

              {/* Appointments of the Day */}
              <div className="space-y-4">
                {grouped[date].map((app, index) => (
                  <div
                    key={index}
                    className="p-5 border rounded-lg bg-gray-50 shadow-sm flex justify-between items-center"
                  >
                    <div className="flex items-center gap-4">
                      <FaUser className="text-purple-500" size={24} />

                      <div>
                        <p className="font-semibold text-lg">{app.patient}</p>
                        <p className="text-sm text-gray-500">{app.time}</p>
                      </div>
                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-white font-medium ${
                        app.status === "Done"
                          ? "bg-green-600"
                          : app.status === "Upcoming"
                          ? "bg-blue-600"
                          : "bg-red-600"
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

// Helper to format date
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
