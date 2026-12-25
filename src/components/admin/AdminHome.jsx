
import { useData } from "../../DataContext";
import { today } from "../../api";
import DashboardHero from "../common/DashboardHero";

export default function AdminHome() {
  const { db } = useData();

  const todayAppointments = db.appointments.filter(
    (a) => a.date === today()
  ).length;

  return (
    <div className="w-full space-y-5">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage hospital activities and monitor overall performance.
        </p>
      </div>

      <DashboardHero />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <div className="bg-white rounded-xl shadow-sm border p-5 border-l-4 border-blue-500">
          <p className="text-gray-500 text-sm">Total Doctors</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {db.doctors.length}
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Registered medical professionals
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-5 border-l-4 border-green-500">
          <p className="text-gray-500 text-sm">Total Patients</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {db.patients.length}
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Registered patients
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-5 border-l-4 border-purple-500 sm:col-span-2 lg:col-span-1">
          <p className="text-gray-500 text-sm">Appointments Today</p>
          <h2 className="text-3xl font-bold text-purple-600 mt-2">
            {todayAppointments}
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Total appointments scheduled today
          </p>
        </div>

      </div>
    </div>
  );
}
