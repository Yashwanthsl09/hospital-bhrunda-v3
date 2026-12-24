
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@mui/material";
import { useData } from "../../DataContext";
import Details from "../common/Details";
import MedicineTable from "../common/MedicineTable";

export default function MyTreatment() {
  const { id } = useParams();
  const { db } = useData();
  const [selectedId, setSelectedId] = useState(null);

  const phone = db.patients.find(
    (p) => String(p.id) === id
  )?.phone;

  const list = db.appointments.filter(
    (a) => a.phone === phone && a.status === "done"
  );

  if (!list.length) {
    return (
      <p className="p-6 text-center text-gray-500">
        No treatment records yet.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      {list.map((a) => (
        <section
          key={a.id}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                {a.date}
              </h2>

              <p className="text-sm text-gray-500">
                Dr. {db.doctors.find(
                  (d) => String(d.id) === String(a.doctorId)
                )?.name}
              </p>
            </div>

            <Button
              variant="contained"
              color="primary"
              size="medium"
              onClick={() =>
                setSelectedId(
                  selectedId === a.id ? null : a.id
                )
              }
            >
              {selectedId === a.id ? "Hide Details" : "View"}
            </Button>
          </div>

          {selectedId === a.id && (
            <div className="mt-5 space-y-4 border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-gray-800">
                Treatment Details
              </h3>

              <Details item={a} />

              <h3 className="font-semibold text-gray-800">
                Prescribed Medicines
              </h3>

              <MedicineTable
                medicines={a.record?.medicines || []}
              />
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
