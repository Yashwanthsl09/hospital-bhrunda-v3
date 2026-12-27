
import CountUp from "react-countup";
import { motion } from "motion/react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { TIMES, isFree } from "../../api";

// Get next seven days
export const nextDays = () => {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toLocaleDateString("en-CA");
  });
};

// Calculate doctor availability
export function slotsFor(db, doctor, date) {
  const appointments = db.appointments || [];

  const booked = appointments.filter(
    (a) =>
      String(a.doctorId) === String(doctor.id) &&
      a.date === date &&
      a.status !== "cancelled"
  ).length;

  const leave = doctor.blocked?.includes(date) || false;

  const free = leave
    ? 0
    : TIMES.filter((time) =>
        isFree(db, doctor.id, date, time)
      ).length;

  return { booked, free, leave };
}

// Monthly treatment calculation
export function monthly(list) {
  const count = {};

  list.forEach((appointment) => {
    if (!appointment.date) return;

    const month = appointment.date.slice(0, 7);

    count[month] = (count[month] || 0) + 1;
  });

  return Object.keys(count)
    .sort()
    .map((month) => ({
      month,
      Treatments: count[month],
    }));
}

// Welcome banner
export function Banner({ title, text }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl bg-cover bg-center p-8 text-white shadow-xl md:p-12"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(6,32,47,.95), rgba(15,118,110,.65)), url(/h1.avif)",
      }}
    >
      <h1 className="text-3xl font-bold md:text-4xl">
        {title}
      </h1>

      <p className="mt-2 text-sky-100">
        {text}
      </p>
    </motion.header>
  );
}

// Dashboard statistics
export function Stats({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map(({ label, value, Icon }) => (
        <motion.div
          key={label}
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-slate-100 bg-white p-4 shadow-md"
        >
          <span className="inline-flex rounded-xl bg-teal-50 p-2 text-teal-700">
            <Icon size={22} />
          </span>

          <p className="mt-2 text-3xl font-bold text-slate-800">
            <CountUp
              end={Number(value) || 0}
              preserveValue
            />
          </p>

          <p className="text-sm text-slate-500">
            {label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

// Reusable dashboard card
export function Card({ title, children }) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-md">
      <h2 className="mb-3 text-lg font-bold text-slate-800">
        {title}
      </h2>

      {children}
    </section>
  );
}

// Monthly treatment chart
export function TreatmentChart({ data = [] }) {
  if (!data.length) {
    return (
      <div className="flex h-60 items-center justify-center text-slate-400">
        No treatments available yet.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="month" />

        <YAxis
          width={30}
          allowDecimals={false}
        />

        <Tooltip />

        <Area
          type="monotone"
          dataKey="Treatments"
          stroke="#0f766e"
          fill="#99f6e4"
          strokeWidth={3}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Regular and emergency treatment chart
export function Donut({ data = [] }) {
  const colors = ["#0f766e", "#dc2626"];

  if (!data.some((item) => item.value > 0)) {
    return (
      <div className="flex h-60 items-center justify-center text-slate-400">
        No treatments available yet.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={55}
          outerRadius={85}
          paddingAngle={4}
        >
          {data.map((item, index) => (
            <Cell
              key={item.name}
              fill={colors[index % colors.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

// Doctor availability chart
export function SlotChart({ data = [] }) {
  if (!data.length) {
    return (
      <div className="flex h-60 items-center justify-center text-slate-400">
        Availability data not available.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="day" />

        <YAxis
          width={30}
          allowDecimals={false}
        />

        <Tooltip />
        <Legend />

        <Bar
          dataKey="Booked"
          stackId="a"
          fill="#0369a1"
        />

        <Bar
          dataKey="Free"
          stackId="a"
          fill="#5eead4"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
