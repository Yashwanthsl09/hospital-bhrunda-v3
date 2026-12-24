
import { useState } from "react";
import { Button, TextField, MenuItem } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useData } from "../../DataContext";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const getDay = (date) =>
  DAYS[new Date(date + "T00:00").getDay()];

export default function AdminPatients() {
  const { db } = useData();
  const navigate = useNavigate();

  const [order, setOrder] = useState("newest");
  const [year, setYear] = useState("all");
  const [date, setDate] = useState("");
  const [day, setDay] = useState("all");

  // Get completed appointments
  const done = db.appointments.filter(
    (a) => a.status === "done"
  );

  // Get available years
  const years = [
    ...new Set(done.map((a) => a.date.slice(0, 4))),
  ]
    .sort()
    .reverse();

  // Apply filters and sorting
  const list = done
    .filter((a) => year === "all" || a.date.startsWith(year))
    .filter((a) => date === "" || a.date === date)
    .filter((a) => day === "all" || getDay(a.date) === day)
    .sort((a, b) => {
      const result = (a.date + a.time).localeCompare(
        b.date + b.time
      );

      return order === "oldest" ? result : -result;
    });

  // Clear all filters
  function clearFilters() {
    setOrder("newest");
    setYear("all");
    setDate("");
    setDay("all");
  }

  if (!done.length) {
    return <p>No treated patients yet.</p>;
  }

  return (
    <div className="space-y-4">

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">

        <TextField
          select
          label="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          fullWidth
        >
          <MenuItem value="all">All years</MenuItem>

          {years.map((y) => (
            <MenuItem key={y} value={y}>
              {y}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Date"
          value={date}
          slotProps={{
            inputLabel: { shrink: true },
          }}
          onChange={(e) => setDate(e.target.value)}
          fullWidth
        />

        <TextField
          select
          label="Day"
          value={day}
          onChange={(e) => setDay(e.target.value)}
          fullWidth
        >
          <MenuItem value="all">All days</MenuItem>

          {DAYS.map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </TextField>

      </div>

      {/* Clear Filters */}
      <Button
        variant="outlined"
        onClick={clearFilters}
      >
        Clear Filters
      </Button>

      {/* Record Count */}
      <p className="text-sm text-gray-600">
        Showing {list.length} of {done.length} records
      </p>

      {/* Patient List */}
      <div className="space-y-3">

        {list.map((a) => (
          <div
            key={a.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >

            {/* Patient Details */}
            <div className="space-y-1">
              <p className="font-semibold text-gray-800">
                {a.name}
              </p>

              <p className="text-sm text-gray-600">
                {a.phone}
              </p>

              <p className="text-sm text-gray-500">
                {a.date} ({getDay(a.date)})
              </p>
            </div>

            {/* View Button */}
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate(String(a.id))}
              className="self-start sm:self-center"
            >
              View
            </Button>

          </div>
        ))}

        {list.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            No patients found for the selected filters.
          </p>
        )}

      </div>
    </div>
  );
}
