import { TextField, MenuItem } from "@mui/material";
import { useData } from "../../DataContext";
import { TIMES, today, isFree } from "../../api";

// Date and time inputs. Admin may book a blocked date after calling the doctor.
export default function SlotPicker({
  doctorId,
  date,
  time,
  onDate,
  onTime,
  skipId,
  admin,
}) {
  const { db } = useData();
  const blocked = db.doctors
    .find((d) => d.id === doctorId)
    ?.blocked.includes(date);
  return (
    <>
      <TextField
        type="date"
        label="Date"
        value={date}
        slotProps={{
          inputLabel: { shrink: true },
          htmlInput: { min: today() },
        }}
        onChange={(e) => {
          onDate(e.target.value);
          onTime("");
        }}
      />
      {blocked && (
        <p className="text-red-700">
          {admin
            ? "Doctor is marked unavailable. Call before booking."
            : "Doctor is not available on this date."}
        </p>
      )}
      <TextField
        select
        label="Time"
        value={time}
        onChange={(e) => onTime(e.target.value)}
        disabled={!doctorId || !date || (blocked && !admin)}
      >
        {TIMES.map((t) => (
          <MenuItem
            key={t}
            value={t}
            disabled={!isFree(db, doctorId, date, t, skipId)}
          >
            {t}
          </MenuItem>
        ))}
      </TextField>
    </>
  );
}
