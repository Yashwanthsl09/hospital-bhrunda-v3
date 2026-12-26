import { useState } from "react";
import { Button, TextField, MenuItem, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useData } from "../../DataContext";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const toDate = (date) => new Date(date + "T00:00");
const getDay = (date) => DAYS[toDate(date).getDay()];
const format = (date, options) => toDate(date).toLocaleDateString("en-IN", options);

export default function AdminPatients() {
  const { db } = useData();
  const navigate = useNavigate();

  const [order, setOrder] = useState("newest");
  const [year, setYear] = useState("all");
  const [date, setDate] = useState("");
  const [day, setDay] = useState("all");

  const done = db.appointments.filter((a) => a.status === "done");
  const years = [...new Set(done.map((a) => a.date.slice(0, 4)))].sort().reverse();

  const list = done
    .filter((a) => year === "all" || a.date.startsWith(year))
    .filter((a) => date === "" || a.date === date)
    .filter((a) => day === "all" || getDay(a.date) === day)
    .sort((a, b) => {
      const result = (a.date + a.time).localeCompare(b.date + b.time);
      return order === "oldest" ? result : -result;
    });

  // Group by month, keeping the sorted order
  const months = list.reduce((groups, a) => {
    const key = a.date.slice(0, 7);
    (groups[key] ||= []).push(a);
    return groups;
  }, {});

  function clearFilters() {
    setOrder("newest");
    setYear("all");
    setDate("");
    setDay("all");
  }

  if (!done.length) {
    return <p className="text-slate-500">No treated patients yet.</p>;
  }

  const select = (label, value, set, options) => (
    <TextField select size="small" label={label} value={value} onChange={(e) => set(e.target.value)}>
      {options.map(([v, text]) => (
        <MenuItem key={v} value={v}>{text}</MenuItem>
      ))}
    </TextField>
  );

  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Patient records</h2>
          <p className="text-sm text-slate-500">Showing {list.length} of {done.length} completed visits</p>
        </div>
        <Button onClick={clearFilters}>Clear filters</Button>
      </header>

      <Paper variant="outlined" sx={{ borderRadius: 3 }} className="p-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {select("Sort", order, setOrder, [["newest", "Newest first"], ["oldest", "Oldest first"]])}
        {select("Year", year, setYear, [["all", "All years"], ...years.map((y) => [y, y])])}
        {select("Day", day, setDay, [["all", "All days"], ...DAYS.map((d) => [d, d])])}
        <TextField
          type="date"
          size="small"
          label="Date"
          value={date}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(e) => setDate(e.target.value)}
        />
      </Paper>

      {Object.entries(months).map(([month, visits]) => (
        <section key={month}>
          <h3 className="mb-2 font-semibold text-slate-700">
            {format(month + "-01", { month: "long", year: "numeric" })}
          </h3>

          <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }} className="divide-y divide-slate-200">
            {visits.map((a) => (
              <div key={a.id} className="flex items-center gap-3 p-3 hover:bg-slate-50">
                <div className="w-14 shrink-0 rounded-lg bg-slate-900 py-1 text-center text-white">
                  <p className="text-lg font-semibold leading-tight">{a.date.slice(8)}</p>
                  <p className="text-xs text-slate-300">{format(a.date, { weekday: "short" })}</p>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-slate-900">{a.name}</p>
                  <p className="text-sm text-slate-500">
                    <a href={`tel:${a.phone}`} className="hover:underline">{a.phone}</a>
                  </p>
                </div>

                <p className="hidden sm:block text-sm text-slate-500">{a.time}</p>

                <Button variant="outlined" size="small" onClick={() => navigate(String(a.id))}>
                  View
                </Button>
              </div>
            ))}
          </Paper>
        </section>
      ))}

      {list.length === 0 && (
        <p className="py-6 text-center text-slate-500">
          No visits match these filters. Clear them to see all records.
        </p>
      )}
    </div>
  );
}
