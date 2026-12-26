import { useState } from "react";
import { Alert, Button, TextField, MenuItem, Paper } from "@mui/material";
import { useData } from "../../DataContext";
import { api, isFree, today } from "../../api";
import SlotPicker from "../common/SlotPicker";

const empty = {
  name: "",
  phone: "",
  reason: "",
  doctorId: "",
  date: today(),
  time: "",
};
const card = { borderRadius: 3 };

export default function EmergencyBooking() {
  const { db, reload } = useData();
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const set = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  // earlier treatments of this patient, to help choose the doctor
  const history = db.appointments.filter(
    (a) => a.phone === form.phone && a.status === "done",
  );

  async function book() {
    if (
      !form.name ||
      !/^\d{10}$/.test(form.phone) ||
      !form.reason ||
      !form.time
    )
      return setMessage("Fill every field (phone needs 10 digits).");
    const latest = await reload();
    if (!latest || !isFree(latest, form.doctorId, form.date, form.time))
      return setMessage("That slot is no longer free.");
    if (!latest.patients.some((p) => p.phone === form.phone))
      await api.post("/patients", { name: form.name, phone: form.phone });
    await api.post("/appointments", {
      ...form,
      emergency: true,
      status: "booked",
      bookedAt: Date.now(),
    });
    await reload();
    setForm(empty);
    setMessage("Emergency slot booked.");
  }

  return (
    <div className="flex flex-col gap-4">
      <header className="border-l-4 border-red-600 pl-3">
        <h1 className="text-2xl font-semibold text-slate-900">
          Emergency case booking
        </h1>
        <p className="text-sm text-slate-500">
          Enter the patient, choose a doctor, then pick a slot.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-3 items-start">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Paper
            variant="outlined"
            sx={card}
            className="p-4 grid gap-3 sm:grid-cols-2"
          >
            <h2 className="sm:col-span-2 font-semibold text-slate-900">
              Patient
            </h2>
            <TextField
              size="small"
              label="Patient name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
            />
            <TextField
              size="small"
              label="Patient phone"
              type="tel"
              value={form.phone}
              onChange={(e) =>
                set("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              slotProps={{ htmlInput: { inputMode: "numeric" } }}
            />{" "}
            <TextField
              className="sm:col-span-2"
              label="Reason"
              multiline
              minRows={2}
              value={form.reason}
              onChange={(e) => set("reason", e.target.value)}
            />
          </Paper>

          <Paper
            variant="outlined"
            sx={card}
            className="p-4 flex flex-col gap-3"
          >
            <h2 className="font-semibold text-slate-900">Doctor and slot</h2>
            <TextField
              select
              size="small"
              label="Doctor"
              value={form.doctorId}
              onChange={(e) =>
                setForm({ ...form, doctorId: e.target.value, time: "" })
              }
            >
              {db.doctors.map((d) => (
                <MenuItem key={d.id} value={d.id}>
                  {d.name}
                  {d.blocked.includes(form.date) && " (unavailable)"}
                </MenuItem>
              ))}
            </TextField>
            <SlotPicker
              admin
              doctorId={form.doctorId}
              date={form.date}
              time={form.time}
              onDate={(v) => set("date", v)}
              onTime={(v) => set("time", v)}
            />
          </Paper>

          {message && (
            <Alert
              severity={
                message === "Emergency slot booked." ? "success" : "error"
              }
            >
              {message}
            </Alert>
          )}
          <Button
            variant="contained"
            color="error"
            size="large"
            disableElevation
            onClick={book}
          >
            Book emergency slot
          </Button>
        </div>

        <Paper
          variant="outlined"
          sx={card}
          className="p-4 flex flex-col gap-3 bg-slate-50"
        >
          <h2 className="font-semibold text-slate-900">Past visits</h2>
          {history.length === 0 && (
            <p className="text-sm text-slate-500">
              {form.phone.length === 10
                ? "No past visits for this number."
                : "Enter the phone number to see earlier treatments."}
            </p>
          )}
          {history.map((a) => (
            <div key={a.id} className="border-l-2 border-slate-300 pl-3">
              <p className="text-sm font-medium text-slate-900">{a.date}</p>
              <p className="text-sm text-slate-600">
                {db.doctors.find((d) => d.id === a.doctorId)?.name}
              </p>
              <p className="text-sm text-slate-500">{a.record?.description}</p>
            </div>
          ))}
        </Paper>
      </div>
    </div>
  );
}
