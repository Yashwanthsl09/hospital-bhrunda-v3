import { useNavigate, useParams } from "react-router-dom";
import { Paper, Button } from "@mui/material";
import { useData } from "../../DataContext";

export default function Appointments() {
  const { id } = useParams();
  const { db } = useData();
  const navigate = useNavigate();

  const list = db.appointments
    .filter(
      (a) => String(a.doctorId) === id && a.status === "booked"
    )
    .sort((a, b) =>
      (a.date + a.time).localeCompare(b.date + b.time)
    );

  const fromName = (a) =>
    db.doctors.find((d) => d.id === a.fromDoctorId)?.name;

  if (!list.length) {
    return <p>No appointments waiting.</p>;
  }

  return (
    <div className="space-y-4">

      {/* Appointment Cards */}
      {list.map((a) => (
        <Paper
          key={a.id}
          className="p-3 flex flex-wrap justify-between items-center gap-2"
          sx={{
            bgcolor: a.fromDoctorId
              ? "#fef9c3"
              : a.emergency
              ? "#fee2e2"
              : "white",
          }}
        >
          <span>
            {a.phone}, {a.name}
            <br />

            {a.date} at {a.time}

            {a.emergency && (
              <b className="text-red-700">
                {" "}(Emergency: {a.reason})
              </b>
            )}

            {a.fromDoctorId && (
              <b className="block">
                Allotted by {fromName(a)}
              </b>
            )}
          </span>

          <Button
            variant="contained"
            onClick={() =>
              navigate(`/doctor/${id}/treat/${a.id}`)
            }
          >
            Open
          </Button>
        </Paper>
      ))}

      {/* Color Legend */}
      <div className="flex flex-wrap items-center gap-5 mt-4 border-t pt-3">

        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded bg-red-200 border border-red-400"></span>
          <span className="text-sm font-medium text-red-700">
            Emergency Appointment
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded bg-yellow-200 border border-yellow-400"></span>
          <span className="text-sm font-medium text-yellow-700">
            Allotted by Other Doctor
          </span>
        </div>

      </div>
    </div>
  );
}