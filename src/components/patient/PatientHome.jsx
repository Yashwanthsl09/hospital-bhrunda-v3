
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { useData } from "../../DataContext";
import DashboardHero from "../common/DashboardHero";

export default function PatientHome() {
  const { id } = useParams();
  const { db } = useData();
  const navigate = useNavigate();

  const patient = db.patients.find(
    (p) => String(p.id) === id
  );

  return (
    <div className="w-full space-y-5">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, {patient?.name}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Your health journey starts with the right care.
        </p>
      </div>

      <DashboardHero />

      <div className="bg-white rounded-xl shadow-sm border p-6 sm:p-8">

        <div className="max-w-xl">
          <span className="text-sm font-semibold text-blue-600">
            PATIENT SERVICES
          </span>

          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mt-2">
            Book Your Doctor Appointment
          </h2>

          <p className="text-gray-500 text-sm mt-2 leading-6">
            Find experienced doctors, check their availability
            and book your appointment easily through our
            hospital management system.
          </p>

          <Button
            variant="contained"
            onClick={() => navigate(`/patient/${id}/book`)}
            sx={{
              mt: 3,
              borderRadius: "9px",
              textTransform: "none",
              px: 3,
              py: 1.2,
              fontWeight: 600,
            }}
          >
            Book an Appointment
          </Button>
        </div>

      </div>
    </div>
  );
}
