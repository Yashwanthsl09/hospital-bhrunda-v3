import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import { api } from "../api";
import { useData } from "../DataContext";

export default function PatientLogin() {
  const { reload, user, setUser } = useData();
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [isNew, setIsNew] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  if (user?.role === "patient")
    return <Navigate to={`/patient/${user.id}/home`} replace />;

  async function login(e) {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone))
      return setMessage("Enter a 10-digit phone number");
    const db = await reload();
    if (!db) return;
    let patient = db.patients.find((p) => p.phone === phone);
    if (!patient) {
      if (!isNew) {
        setIsNew(true);
        return setMessage("New number. Add your name to continue.");
      }
      if (!name.trim()) return setMessage("Name is required");
      patient = (await api.post("/patients", { name: name.trim(), phone }))
        .data;
      await reload();
    }
    setUser({ role: "patient", id: String(patient.id) });
  }

  return (
  <main
  className="relative flex min-h-screen items-start justify-center bg-[#dde5f0] bg-no-repeat bg-[length:170%] bg-[position:58%_100%] p-4 pt-8 lg:items-center lg:justify-center lg:bg-cover lg:bg-bottom lg:pl-16"
  style={{ backgroundImage: "url(/s3.jpg)" }}
>
      <form
        onSubmit={login}
        noValidate
        className="flex w-full max-w-sm flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8"
      >
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-semibold text-slate-900">
            Patient Login
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome to Hospital Bhrunda
          </p>
        </div>

        <TextField
          label="Phone number"
          type="tel"
          fullWidth
          autoComplete="tel-national"
          inputProps={{ inputMode: "numeric", maxLength: 10 }}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setIsNew(false);
            setMessage("");
          }}
          sx={{
              "& .MuiOutlinedInput-root": { borderRadius: "8px", backgroundColor: "#fff" },
            }}
        />

        {isNew && (
          <TextField
            label="Your name"
            fullWidth
            autoComplete="name"
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: "8px", backgroundColor: "#fff" },
            }}
          />
        )}

        {message && (
          <p
            role="alert"
            className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-rose-600"
          >
            {message}
          </p>
        )}

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disableElevation
          sx={{
            borderRadius: "8px",
            py: 1.4,
            fontWeight: 600,
            textTransform: "none",
            bgcolor: "#0369a1",
            "&:hover": { bgcolor: "#075985" },
          }}
        >
          {isNew ? "Continue" : "Login"}
        </Button>

        <Button
          onClick={() => navigate("/")}
          sx={{ textTransform: "none", color: "#475569" }}
        >
          ← Back to Home
        </Button>
        <p className="mt-2 border-t border-slate-200 pt-4 text-center text-xs text-emerald-900">
  © {new Date().getFullYear()} Hospital Bhrunda. Patient care, your priority.
</p>
      </form>
      
    </main>
  );
}
