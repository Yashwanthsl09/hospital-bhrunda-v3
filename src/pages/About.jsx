import { useNavigate } from "react-router-dom";
import { Ambulance, ArrowLeft, HeartPulse, Phone } from "lucide-react";
import { useData } from "../DataContext";

// Replace everything in [square brackets] with true details of your hospital
const sections = [
  { title: "Who we are", items: ["Hospital Bhrunda is a [type of hospital] in [town], serving patients since [year]."] },
  { title: "Our mission", items: ["To give safe, kind and affordable care to every patient."] },
  { title: "Our vision", items: ["To be the hospital our community trusts first."] },
  { title: "Services", items: ["Outpatient consultation", "Emergency care", "Online appointment booking", "[Laboratory, pharmacy or other services]"] },
  { title: "Facilities", items: ["[Number of beds]", "[ICU and operation theatre]", "[Parking and wheelchair access]"] },
  { title: "Why choose us", items: ["Book your slot online", "View your treatment and medicines online", "[Your hospital's strengths]"] },
  { title: "Before your visit", items: ["Arrive 15 minutes early", "Bring old reports and your current medicines", "Keep your registered phone with you"] },
  { title: "Patient rights", items: ["Respectful treatment", "Clear explanation of your care", "Privacy of your medical records"] },
  { title: "Timings and address", items: ["Appointment slots: 9 AM to 12 noon and 2 PM to 5 PM", "Visiting hours: [timings]", "[Full address]"] },
];

export default function About() {
  const navigate = useNavigate();
  const { db } = useData();

  return (
    <main className="min-h-screen">
      <header className="bg-[#06202f] px-5 py-10 text-white">
        <div className="mx-auto max-w-5xl">
          <button type="button" onClick={() => navigate("/")} className="mb-6 flex cursor-pointer items-center gap-2 hover:underline">
            <ArrowLeft size={18} /> Home
          </button>
          <h1 className="flex items-center gap-3 text-3xl font-bold md:text-5xl">
            <HeartPulse className="text-red-400" size={40} /> About Hospital Bhrunda
          </h1>
          <p className="mt-3 text-sky-100">Your health, our priority.</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-5 px-5 py-10 md:grid-cols-2">
        {sections.map(({ title, items }) => (
          <section key={title} className="rounded-2xl border-t-4 border-teal-600 bg-white p-6 shadow">
            <h2 className="mb-2 text-xl font-semibold">{title}</h2>
            {items.map((item) => <p key={item} className="py-1 text-slate-600">{item}</p>)}
          </section>
        ))}
      </div>

      <footer className="flex flex-wrap justify-center gap-4 bg-teal-800 p-6 text-white">
        <a href={`tel:${db.contacts.admin}`} className="flex items-center gap-2"><Phone size={18} /> Reception: {db.contacts.admin}</a>
        <a href={`tel:${db.contacts.ambulance}`} className="flex items-center gap-2"><Ambulance size={18} /> Ambulance: {db.contacts.ambulance}</a>
      </footer>
    </main>
  );
}
