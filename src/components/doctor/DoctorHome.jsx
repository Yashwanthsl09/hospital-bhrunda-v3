
import { useParams } from "react-router-dom";
import { useData } from "../../DataContext";
import { today } from "../../api";
import DashboardHero from "../common/DashboardHero";

export default function DoctorHome() {
  const { id } = useParams();
  const { db } = useData();

  const doctor = db.doctors.find(
    (d) => String(d.id) === id
  );

  const mine = db.appointments.filter(
    (a) =>
      String(a.doctorId) === id &&
      a.status === "booked"
  );

  const waitingToday = mine.filter(
    (a) => a.date === today()
  ).length;

  return (
    <div className="w-full space-y-5">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, {doctor?.name}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your appointments and patient visits.
        </p>
      </div>

      <DashboardHero />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div className="bg-white rounded-xl shadow-sm border p-5 border-l-4 border-blue-500">
          <p className="text-gray-500 text-sm">
            Waiting Today
          </p>
          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {waitingToday}
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Patients scheduled for today
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-5 border-l-4 border-green-500">
          <p className="text-gray-500 text-sm">
            All Waiting Appointments
          </p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {mine.length}
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Total booked appointments
          </p>
        </div>

      </div>
    </div>
  );
}
