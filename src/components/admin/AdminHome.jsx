import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { CalendarCheck, FileText, Siren, Stethoscope, Users } from "lucide-react";
import { useData } from "../../DataContext";
import { today } from "../../api";
import { Banner, Stats, Card, TreatmentChart, Donut, SlotChart, nextDays, slotsFor, monthly } from "../common/Dashboard";

export default function AdminHome() {
  const { db } = useData();
  const navigate = useNavigate();
  const done = db.appointments.filter((a) => a.status === "done");
  const days = nextDays();

  const slots = days.map((date) => {
    const all = db.doctors.map((d) => slotsFor(db, d, date));
    return {
      day: date.slice(5),
      Booked: all.reduce((sum, s) => sum + s.booked, 0),
      Free: all.reduce((sum, s) => sum + s.free, 0),
    };
  });
  const byDoctor = db.doctors.map((d) => ({ name: d.name, value: done.filter((a) => a.doctorId === d.id).length }));

  return (
    <>
      <Banner title="Admin dashboard" text="Hospital Bhrunda at a glance" />
      <Button variant="contained" color="error" size="large" startIcon={<Siren />} onClick={() => navigate("../emergency", { replace: true })}>
        Emergency booking
      </Button>
      <Stats items={[
        { label: "Doctors", value: db.doctors.length, Icon: Stethoscope },
        { label: "Patients", value: db.patients.length, Icon: Users },
        { label: "Appointments today", value: db.appointments.filter((a) => a.date === today()).length, Icon: CalendarCheck },
        { label: "Treatments", value: done.length, Icon: FileText },
      ]} />
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Treatments by month"><TreatmentChart data={monthly(done)} /></Card>
        <Card title="Treatments by doctor"><Donut data={byDoctor} /></Card>
      </div>
      <Card title="Slots in the next 7 days"><SlotChart data={slots} /></Card>
      <Card title="Doctor availability (free slots)">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-sm">
            <thead>
              <tr><th className="text-left">Doctor</th>{days.map((d) => <th key={d} className="p-2">{d.slice(5)}</th>)}</tr>
            </thead>
            <tbody>
              {db.doctors.map((doctor) => (
                <tr key={doctor.id} className="border-t">
                  <td className="p-2 text-left font-semibold">{doctor.name}</td>
                  {days.map((date) => {
                    const s = slotsFor(db, doctor, date);
                    return (
                      <td key={date} className="p-1">
                        <span className={`block rounded-lg px-2 py-1 ${s.leave ? "bg-red-100 text-red-700" : s.free ? "bg-green-100 text-green-800" : "bg-slate-100"}`}>
                          {s.leave ? "Leave" : s.free || "Full"}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
