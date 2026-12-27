import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Activity, Ambulance, ArrowRight, HeartPulse, ShieldCheck, Stethoscope, UserRound, Baby, Bone,
  Brain, Heart, Phone, CalendarCheck, Clock, ShieldPlus,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useData } from "../DataContext";

// Put s2.png inside your public folder
const BACKGROUND = "/s22.png";

const roles = [
  { path: "admin", label: "Admin", hint: "Manage staff and hospital records", Icon: ShieldCheck },
  { path: "doctor", label: "Doctors", hint: "View patients and appointments", Icon: Stethoscope },
  { path: "patient", label: "Patient", hint: "Book visits and check reports", Icon: UserRound },
];

const departments = [
  { name: "Cardiology", image: "/l4.jpg", text: "Heart check-ups and care", Icon: Heart },
  { name: "Neurology", image: "/l3.avif", text: "Brain and nerve treatment", Icon: Brain },
  { name: "Orthopaedics", image: "/l2.webp", text: "Bones and joints", Icon: Bone },
  { name: "Paediatrics", image: "/l1.jpg", text: "Specialized healthcare for children", Icon: Baby },
];

const steps = [
  "Log in with your phone number",
  "Choose a doctor, date and time",
  "Visit and view your treatment online",
];

export default function Landing() {
  const { db } = useData();
  const navigate = useNavigate();

  const ambulanceNumber = db?.contacts?.ambulance || "";
  const adminNumber = db?.contacts?.admin || "";

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative isolate flex min-h-screen flex-col justify-end overflow-hidden bg-[#06202f]"
      >
        {/* Background Image */}
        <motion.img
          src={BACKGROUND}
          alt="Hospital background"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-top brightness-105 contrast-110 saturate-125"
        />

        {/* Background Overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06202f] via-[#06202f]/60 via-40% to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06202f]/40 via-transparent to-transparent" />

        {/* ================= HEADER BAR ================= */}
        <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 border-b border-white/15 bg-[#06202f]/70 px-4 py-3 text-white backdrop-blur-md sm:px-8">
          <button type="button" onClick={() => navigate("/about")} className="cursor-pointer text-base font-semibold hover:underline sm:text-lg">
            About
          </button>

          <div className="flex items-center gap-3 sm:gap-6">
            {adminNumber && (
              <a href={`tel:${adminNumber}`} aria-label={`Call reception ${adminNumber}`} className="flex items-center gap-3 hover:text-sky-200">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40">
                  <Phone size={18} />
                </span>
                <span className="hidden leading-tight sm:block">
                  <span className="block text-xs text-slate-300">Reception</span>
                  <span className="font-semibold tracking-wide">{adminNumber}</span>
                </span>
              </a>
            )}

            {ambulanceNumber && (
              <a href={`tel:${ambulanceNumber}`} aria-label={`Call emergency ${ambulanceNumber}`} className="flex items-center gap-3 rounded-full bg-red-600 py-1.5 pl-1.5 pr-5 shadow-lg hover:bg-red-700">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-600">
                  <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
                  <Ambulance size={20} className="relative" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-red-100">Emergency</span>
                  <span className="text-lg font-bold">{ambulanceNumber}</span>
                </span>
              </a>
            )}
          </div>
        </header>

        {/* ================= HERO CONTENT ================= */}
        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-28 sm:px-8 md:pb-14">
          {/* Animated Heart Icon */}
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-red-600 shadow-xl"
          >
            <HeartPulse size={32} />
          </motion.div>

          {/* Hospital Name */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl font-extrabold tracking-tight text-white drop-shadow-xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Hospital <span className="text-sky-300">Bhrunda</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 flex items-center gap-2 text-base font-medium text-sky-100/90 md:text-xl"
          >
            <Activity className="shrink-0 text-teal-300" />
            Your health, our priority. Choose how you want to sign in.
          </motion.p>

          {/* Small Trust Information */}
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium text-white/90">
            <span className="flex items-center gap-2"><ShieldPlus size={17} className="text-teal-300" /> Trusted Healthcare</span>
            <span className="flex items-center gap-2"><Clock size={17} className="text-teal-300" /> Patient Care</span>
            <span className="flex items-center gap-2"><CalendarCheck size={17} className="text-teal-300" /> Easy Appointments</span>
          </div>

          {/* ================= ROLE SELECTION ================= */}
          <nav aria-label="Choose your role" className="mt-8 grid gap-3 md:grid-cols-3">
            {roles.map(({ path, label, hint, Icon }, index) => (
              <motion.button
                key={path}
                type="button"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.12 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/" + path)}
                className="group flex cursor-pointer items-center gap-4 rounded-xl border-t-4 border-teal-500 bg-white/95 px-5 py-4 text-left shadow-xl backdrop-blur-md transition hover:border-sky-600 hover:bg-white focus-visible:outline-4 focus-visible:outline-sky-300"
              >
                <span className="rounded-full bg-teal-50 p-3 text-teal-700 transition group-hover:bg-sky-100 group-hover:text-sky-700">
                  <Icon size={28} />
                </span>
                <span className="flex-1">
                  <span className="block text-xl font-semibold text-slate-900 group-hover:text-sky-700">{label}</span>
                  <span className="block text-sm text-slate-600">{hint}</span>
                </span>
                <ArrowRight className="text-teal-600 transition-transform group-hover:translate-x-1" size={21} />
              </motion.button>
            ))}
          </nav>
        </div>
      </motion.main>

      {/* ================= MAIN CONTENT ================= */}
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-14">
        {/* ================= DEPARTMENTS ================= */}
        <section>
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-teal-700">Our Specialities</p>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Our Departments</h2>
            <p className="mt-2 text-slate-500">Comprehensive medical care across multiple specialities.</p>
          </div>
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            autoplay={{ delay: 3000, pauseOnMouseEnter: true }}
            navigation
            pagination={{ clickable: true }}
            loop
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="!pb-12"
          >
            {departments.map(({ name, text, image, Icon }) => (
              <SwiperSlide key={name}>
                {/* teal colour shows until the photo is in the public folder */}
                <div className="relative h-80 overflow-hidden rounded-2xl bg-teal-800 bg-cover bg-center shadow-lg" style={{ backgroundImage: `url(${image})` }}>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06202f] to-transparent p-5 pt-20 text-white">
                    <Icon size={30} className="mb-2 text-teal-300" />
                    <h3 className="text-xl font-bold">{name}</h3>
                    <p className="text-sm text-slate-200">{text}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* ================= DOCTORS ================= */}
        <section>
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-sky-700">Medical Professionals</p>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Our Doctors</h2>
            <p className="mt-2 text-slate-500">Meet our healthcare professionals.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {db.doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-md transition hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                  <Stethoscope size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{doctor.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">Medical Professional</p>
                </div>
                <ShieldCheck size={19} className="ml-auto text-teal-600" />
              </motion.div>
            ))}
            {db.doctors.length === 0 && (
              <p className="col-span-full rounded-xl bg-slate-50 p-6 text-center text-slate-500">
                Doctor information will be available soon.
              </p>
            )}
          </div>
        </section>

        {/* ================= HOW TO BOOK ================= */}
        <section>
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-teal-700">Simple Process</p>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">How to Book an Appointment</h2>
            <p className="mt-2 text-slate-500">Get access to healthcare in three simple steps.</p>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative rounded-xl border border-slate-100 bg-white p-6 shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-xl font-bold text-teal-700">
                  {index + 1}
                </div>
                <p className="font-semibold leading-relaxed text-slate-800">{step}</p>
              </motion.li>
            ))}
          </ol>
        </section>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#06202f] px-5 py-10 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {/* Hospital Details */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-red-400">
                <HeartPulse size={27} />
              </div>
              <h3 className="text-xl font-bold">Hospital Bhrunda</h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              Your health, our priority. Providing quality healthcare and compassionate medical services.
            </p>
          </div>

          {/* Reception */}
          <div>
            <h3 className="mb-4 font-bold text-white">Contact Reception</h3>
            {adminNumber && (
              <a href={`tel:${adminNumber}`} className="inline-flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-200 transition hover:bg-white/20">
                <Phone size={19} className="text-teal-300" />
                <span>
                  <span className="block text-xs text-slate-400">Admin / Reception</span>
                  <span className="font-semibold">{adminNumber}</span>
                </span>
              </a>
            )}
          </div>

          {/* Emergency */}
          <div>
            <h3 className="mb-4 font-bold text-white">Emergency Assistance</h3>
            {ambulanceNumber && (
              <a href={`tel:${ambulanceNumber}`} className="inline-flex items-center gap-3 rounded-lg  px-4 py-3 text-sm text-white transition hover:bg-red-600/40">
                <Ambulance size={21} className="text-red-400" />
                <span>
                  <span className="block text-xs text-red-200">Emergency Contact</span>
                  <span className="font-semibold">{ambulanceNumber}</span>
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Hospital Bhrunda. All rights reserved.
          <p className="mt-1">Designed for better healthcare management.</p>
        </div>
      </footer>
    </>
  );
}
