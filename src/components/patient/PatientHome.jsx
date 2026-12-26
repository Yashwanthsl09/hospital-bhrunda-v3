import { useParams, useNavigate } from "react-router-dom";
import { Button, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { motion } from "motion/react";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";
import { Ambulance, CalendarCheck, CalendarPlus, ChevronDown, FileText, FlaskConical, HeartPulse, Phone, Pill, ScanLine, CheckCircle2, Stethoscope } from "lucide-react";
import { useData } from "../../DataContext";
import { today } from "../../api";
// change this path if your DashboardHero.jsx is in another folder
import DashboardHero from "../common/DashboardHero";

// Sample services: keep only what your hospital really offers
const services = [
  { name: "Consultation", text: "Meet our doctors by appointment.", Icon: Stethoscope },
  { name: "Emergency care", text: "Call us for urgent help.", Icon: Ambulance },
  { name: "Laboratory", text: "Blood and urine tests.", Icon: FlaskConical },
  { name: "Pharmacy", text: "Medicines prescribed by your doctor.", Icon: Pill },
  { name: "Scanning", text: "X-ray and ultrasound.", Icon: ScanLine },
  { name: "Heart check-up", text: "Pulse and blood pressure checks.", Icon: HeartPulse },
];

const questions = [
  ["How do I book?", "Open Doctor availability, then choose a doctor, date and time."],
  ["Can I change my slot?", "Yes, within 1 hour of booking. Emergency slots cannot be changed."],
  ["What should I bring?", "Bring old reports and the medicines you are taking."],
];

// Photos come from your public folder
const departments = [
  { name: "Cardiology", image: "/l4.jpg" },
  { name: "Orthopaedics", image: "/l2.webp" },
  { name: "Paediatrics", image: "/l1.jpg" },
];

const tips = [
  { title: "Stay active", text: "Regular walking supports your heart. Ask your doctor what suits you.", image: "/h2.avif" },
  { title: "Take medicines on time", text: "Follow the morning, afternoon and night marks in your report.", image: "/h4.jpg" },
  { title: "Keep your reports", text: "Old reports help your doctor understand your health.", image: "/h1.avif" },
];

export default function PatientHome() {
  const { id } = useParams();
  const { db } = useData();
  const navigate = useNavigate();
  const go = (page) => navigate(`/patient/${id}/${page}`);

  const patient = db.patients.find((p) => String(p.id) === id);
  const mine = db.appointments
    .filter((a) => a.phone === patient?.phone)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const upcoming = mine.filter((a) => a.status === "booked" && a.date >= today());
  const visits = mine.filter((a) => a.status === "done");
  const next = upcoming[0];
  const chart = visits.map((a) => ({ date: a.date, Pulse: Number(a.record.pulse) || null, Sugar: Number(a.record.sugar) || null }));

  const stats = [
    { label: "Upcoming", value: upcoming.length, Icon: CalendarCheck },
    { label: "Past visits", value: visits.length, Icon: FileText },
    { label: "Doctors", value: db.doctors.length, Icon: Stethoscope },
  ];
  const actions = [
    { label: "Book appointment", page: "book", Icon: CalendarPlus },
    { label: "My slots", page: "slots", Icon: CalendarCheck },
    { label: "My treatment", page: "treatment", Icon: FileText },
    { label: "Emergency", page: "emergency", Icon: Ambulance },
  ];

  return (
    <div className="flex flex-col gap-8">
      <DashboardHero />
      <h1 className="text-2xl font-bold">Welcome, {patient?.name}</h1>

      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ label, value, Icon }) => (
          <div key={label} className="rounded-2xl bg-white p-4 shadow">
            <Icon className="text-teal-700" />
            <p className="text-3xl font-bold">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-800 p-5 text-white shadow">
        <div>
          <h2 className="text-sm text-teal-100">Next appointment</h2>
          <p className="text-lg font-semibold">
            {next ? `${db.doctors.find((d) => d.id === next.doctorId)?.name}, ${next.date} at ${next.time}` : "Nothing booked yet"}
          </p>
        </div>
        <Button variant="contained" color="inherit" sx={{ color: "#115e59" }} onClick={() => go(next ? "slots" : "book")}>
          {next ? "View" : "Book now"}
        </Button>
      </section>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {actions.map(({ label, page, Icon }) => (
          <motion.button key={page} type="button" whileHover={{ y: -4 }} onClick={() => go(page)} className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl bg-white p-4 font-semibold shadow">
            <Icon size={30} className={page === "emergency" ? "text-red-600" : "text-teal-700"} />
            {label}
          </motion.button>
        ))}
      </div>

      <section className="grid overflow-hidden rounded-3xl bg-white shadow md:grid-cols-2">
        <img src="/h2.avif" alt="Medical team" className="h-64 w-full object-cover md:h-full" />
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-bold">Care that is easy to reach</h2>
          {["Book your doctor online", "See your treatment any time", "Medicine timings in one clear table", "Emergency numbers one tap away"].map((text) => (
            <p key={text} className="mt-3 flex items-center gap-2"><CheckCircle2 size={20} className="shrink-0 text-teal-600" /> {text}</p>
          ))}
          <Button variant="contained" sx={{ mt: 3 }} onClick={() => go("book")}>Book a visit</Button>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Departments</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {departments.map(({ name, image }) => (
            <motion.div key={name} whileHover={{ scale: 1.03 }} className="relative h-40 rounded-2xl bg-teal-700 bg-cover bg-center shadow" style={{ backgroundImage: `url(${image})` }}>
              <p className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-black/60 p-2 text-center font-semibold text-white">{name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Our doctors</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {db.doctors.map((d) => (
            <div key={d.id} className="rounded-2xl bg-white p-4 text-center shadow">
              <span className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-sky-800"><Stethoscope size={30} /></span>
              <p className="font-semibold">{d.name}</p>
              <p className="mb-2 text-sm text-slate-500">{d.specialty || "Consultant"}</p>
              <Button size="small" onClick={() => go("book")}>Book</Button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Our services</h2>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {services.map(({ name, text, Icon }) => (
            <div key={name} className="rounded-2xl border border-slate-200 bg-white p-4 hover:shadow-lg">
              <Icon className="mb-2 text-sky-700" />
              <h3 className="font-semibold">{name}</h3>
              <p className="text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow">
        <h2 className="mb-3 text-xl font-bold">My pulse and sugar</h2>
        {chart.length ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis width={40} />
              <Tooltip />
              <Legend />
              <Line dataKey="Pulse" stroke="#dc2626" strokeWidth={2} />
              <Line dataKey="Sugar" stroke="#0f766e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-slate-500">Your readings will appear after your first visit.</p>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Health tips</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {tips.map(({ title, text, image }) => (
            <article key={title} className="overflow-hidden rounded-2xl bg-white shadow hover:shadow-xl">
              <img src={image} alt="" className="h-40 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-cover bg-center text-white" style={{ backgroundImage: "linear-gradient(rgba(127,29,29,.85), rgba(127,29,29,.85)), url(/h3.jpg)" }}>
        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold">Medical emergency?</h2>
          <p className="mb-4">Call now. Do not wait for an online booking.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="contained" color="error" href={`tel:${db.contacts.ambulance}`} startIcon={<Ambulance />}>Ambulance {db.contacts.ambulance}</Button>
            <Button variant="outlined" color="inherit" href={`tel:${db.contacts.admin}`} startIcon={<Phone />}>Call admin</Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Common questions</h2>
        {questions.map(([question, answer]) => (
          <Accordion key={question}>
            <AccordionSummary expandIcon={<ChevronDown />}>{question}</AccordionSummary>
            <AccordionDetails>{answer}</AccordionDetails>
          </Accordion>
        ))}
      </section>
    </div>
  );
}
