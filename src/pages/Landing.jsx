import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

// Put s2.png in your project's "public" folder
const BACKGROUND = "/s2.png";

const roles = [
  { path: "admin", label: "Admin", hint: "Manage staff and hospital records" },
  { path: "doctor", label: "Doctors", hint: "View patients and appointments" },
  { path: "patient", label: "Patient", hint: "Book visits and check reports" },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative isolate flex min-h-screen flex-col justify-end overflow-hidden bg-slate-900"
    >
      <img
        src={BACKGROUND}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-top"
      />
      {/* Darkens only the lower part, so faces stay clear */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06202f] via-[#06202f]/70 via-40% to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-8 pt-40 sm:px-8 md:pb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-xl md:text-6xl lg:text-7xl">
          Hospital <span className="text-sky-300">Bhrunda</span>
        </h1>

        <p className="mt-4 text-base font-medium tracking-wide text-sky-100/90 md:text-xl">
          Your health, our priority. Choose how you want to sign in.
        </p>

        <nav
          aria-label="Choose your role"
          className="mt-6 grid gap-3 md:grid-cols-3"
        >
          {roles.map(({ path, label, hint }) => (
            <button
              key={path}
              type="button"
              onClick={() => navigate("/" + path)}
              className="group rounded-xl border-t-4 border-teal-500 bg-white/95 px-5 py-4 text-left shadow-xl backdrop-blur transition hover:border-sky-600 hover:bg-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <span className="block text-xl font-semibold text-slate-900 group-hover:text-sky-700">
                {label}
              </span>
              <span className="mt-1 block text-sm text-slate-600">{hint}</span>
            </button>
          ))}
        </nav>
      </div>
    </motion.main>
  );
}
