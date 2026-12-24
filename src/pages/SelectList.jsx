import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { useData } from "../DataContext";
import { ArrowLeft, UserRound, ChevronRight, Users } from "lucide-react";

export default function SelectList({ role }) {
  const { db } = useData();
  const navigate = useNavigate();

  const people = db[role + "s"] || [];

  return (
    <main className="min-h-screen bg-fuchsia-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <Users size={30} />
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            Hospital Bhrunda
          </p>
        </div>

        {/* Selection Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
          <div className="mb-5 flex items-center justify-between"></div>

          <div className="flex flex-col gap-3">
            {people.map((p) => (
              <button
                key={p.id}
                onClick={() => navigate(`/${role}/${p.id}`)}
                className="group flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-200 hover:border-sky-400 hover:bg-sky-50 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors group-hover:bg-sky-100 group-hover:text-sky-700">
                    <UserRound size={21} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-800">{p.name}</p>
                  </div>
                </div>

                <ChevronRight
                  size={20}
                  className="text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-sky-600"
                />
              </button>
            ))}

            {people.length === 0 && (
              <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
                <UserRound className="mx-auto mb-2 text-slate-400" size={28} />
                <p className="font-medium text-slate-600">
                  No profiles available
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Please contact the hospital administrator.
                </p>
              </div>
            )}
          </div>

          {/* Back Button */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <Button
              fullWidth
              // variant="outlined"
              startIcon={<ArrowLeft size={18} />}
              onClick={() => navigate("/")}
              sx={{
                textTransform: "none",
              }}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
