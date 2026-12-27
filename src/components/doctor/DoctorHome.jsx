import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@mui/material";
import { CalendarCheck, Clock, FileText, Siren } from "lucide-react";
import { useData } from "../../DataContext";
import { today } from "../../api";
import { Banner, Stats, Card, TreatmentChart, Donut, SlotChart, nextDays, slotsFor, monthly } from "../common/Dashboard";

export default function DoctorHome() {
  const { id } = useParams();
  const { db } = useData();
  const navigate = useNavigate();
  const doctor = db.doctors.find((d) => String(d.id) === id);
  const mine = db.appointments.filter((a) => a.doctorId === doctor.id);
  const done = mine.filter((a) => a.status === "done");
  const waiting = mine.filter((a) => a.status === "booked");
  const todays = waiting.filter((a) => a.date === today()).sort((a, b) => a.time.localeCompare(b.time));
  const slots = nextDays().map((date) => {
    const s = slotsFor(db, doctor, date);
    return { day: date.slice(5) + (s.leave ? " (leave)" : ""), Booked: s.booked, Free: s.free };
  });

  return (
    <>
      <Banner title={`Welcome, ${doctor.name}`} text="Your patients and availability" />
      <Stats items={[
        { label: "Waiting today", value: todays.length, Icon: Clock },
        { label: "All waiting", value: waiting.length, Icon: CalendarCheck },
        { label: "Emergency cases", value: waiting.filter((a) => a.emergency).length, Icon: Siren },
        { label: "Treated", value: done.length, Icon: FileText },
      ]} />
      <Card title="Today’s schedule">
        {!todays.length && <p className="text-slate-500">No patients waiting today.</p>}
        {todays.map((a) => (
          <div key={a.id} className={`mb-2 flex items-center justify-between gap-2 rounded-xl border-l-4 p-3 ${a.emergency ? "border-red-600 bg-red-50" : "border-teal-600 bg-slate-50"}`}>
            <span><b>{a.time}</b> {a.name}</span>
            <Button size="small" variant="contained" onClick={() => navigate(`/doctor/${id}/treat/${a.id}`)}>Open</Button>
          </div>
        ))}
      </Card>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="My treatments by month"><TreatmentChart data={monthly(done)} /></Card>
        <Card title="Type of cases treated">
          <Donut data={[
            { name: "Regular", value: done.filter((a) => !a.emergency).length },
            { name: "Emergency", value: done.filter((a) => a.emergency).length },
          ]} />
        </Card>
      </div>
      <Card title="My availability, next 7 days"><SlotChart data={slots} /></Card>
    </>
  );
}
