
import { useParams, useNavigate } from "react-router-dom";
import { Button, Paper, Chip, Divider } from "@mui/material";
import { useData } from "../../DataContext";
import MedicineTable from "../common/MedicineTable";
import Details from "../common/Details";

export default function Report() {
  const { aid } = useParams();
  const navigate = useNavigate();
  const { db } = useData();

  const item = db.appointments.find(
    (a) => String(a.id) === aid
  );

  const doctor = db.doctors.find(
    (d) => d.id === item?.doctorId
  );

  if (!item?.record) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Paper className="p-8 text-center rounded-2xl">
          <h2 className="text-xl font-bold text-slate-800">
            Report Not Found
          </h2>
          <p className="text-slate-500 mt-2">
            No medical report is available for this appointment.
          </p>
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            sx={{ mt: 2, textTransform: "none" }}
          >
            ← Back
          </Button>
        </Paper>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-5 px-3 report-page">

      {/* Back Button */}
      <div className="max-w-5xl mx-auto mb-3 print:hidden">
        <Button
          variant="outlined"
          onClick={() => navigate(-1)}
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontWeight: 600,
            color: "#0f766e",
            borderColor: "#0f766e",
            "&:hover": {
              backgroundColor: "#f0fdfa",
              borderColor: "#115e59",
            },
          }}
        >
          ← Back
        </Button>
      </div>

      <div className="max-w-5xl mx-auto print:hidden mb-4">
        <Details item={item} />
      </div>

      <Paper
        elevation={0}
        className="report-paper max-w-5xl mx-auto bg-white rounded-xl overflow-hidden border border-slate-200"
      >

        {/* Hospital Header */}
        <div className="bg-teal-700 text-white px-6 py-3 report-header">
          <div className="flex justify-between items-center gap-3">
            <div>
              <h1 className="text-lg font-bold">
                Hospital Bhrunda
              </h1>
              <p className="text-teal-100 text-xs">
                Patient Care & Medical Services
              </p>
            </div>

            <div className="text-right">
              <Chip
                label="MEDICAL REPORT"
                size="small"
                sx={{
                  color: "white",
                  border: "1px solid #99f6e4",
                  backgroundColor: "rgba(255,255,255,0.12)",
                  fontWeight: 600,
                  fontSize: "9px",
                  height: 21,
                }}
              />
              <p className="text-xs text-teal-100 mt-1">
                ID: #{item.id}
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-5 report-content">

          {/* Patient Information */}
          <div className="mb-5 report-section">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-3">
              Patient Information
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-3 bg-slate-50 border border-slate-200 rounded-lg p-4 patient-grid">

              <div>
                <p className="text-xs text-slate-500">Patient Name</p>
                <p className="text-sm font-semibold text-slate-800">
                  {item.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Appointment Date</p>
                <p className="text-sm font-semibold text-slate-800">
                  {item.date}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Consulting Doctor</p>
                <p className="text-sm font-semibold text-slate-800">
                  {doctor?.name || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Report Status</p>
                <Chip
                  label="Prescription Available"
                  size="small"
                  color="success"
                  variant="outlined"
                  sx={{ height: 23, fontSize: "10px" }}
                />
              </div>

            </div>
          </div>

          <Divider className="report-divider" />

          {/* Medicine Information */}
          <div className="my-5 report-section">
            <div className="mb-3">
              <h3 className="text-base font-bold text-slate-800">
                Prescribed Medicines
              </h3>
              <p className="text-xs text-slate-500">
                Details of prescribed medication
              </p>
            </div>

            <div className="medicine-table-wrapper border border-slate-200 rounded-lg">
              <MedicineTable
                medicines={item.record.medicines}
              />
            </div>
          </div>

          {/* Footer */}
          <Divider className="report-divider" />

          <div className="flex justify-between gap-4 pt-4 report-footer">
            <div>
              <p className="text-xs font-semibold text-slate-700">
                Hospital Bhrunda
              </p>
              <p className="text-[10px] text-slate-500 mt-1">
                Thank you for choosing our healthcare services.
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs font-semibold text-slate-700">
                Authorized Medical Report
              </p>
              <p className="text-[10px] text-slate-500 mt-1">
                Generated from hospital records
              </p>
            </div>
          </div>

        </div>
      </Paper>

      {/* Print Button */}
      <div className="max-w-5xl mx-auto flex justify-end mt-4 print:hidden">
        <Button
          variant="contained"
          onClick={() => window.print()}
          sx={{
            backgroundColor: "#0f766e",
            borderRadius: "8px",
            px: 3,
            py: 1,
            textTransform: "none",
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "#115e59",
            },
          }}
        >
          Print Medicine Report
        </Button>
      </div>

      {/* Print CSS */}
      <style>
        {`
          @page {
            size: A4 portrait;
            margin: 8mm;
          }

          @media print {

            html, body {
              margin: 0 !important;
              padding: 0 !important;
              background: white !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            .report-page {
              background: white !important;
              padding: 0 !important;
              margin: 0 !important;
              min-height: 0 !important;
            }

            .print\\:hidden {
              display: none !important;
            }

            .report-paper {
              width: 100% !important;
              max-width: none !important;
              border: none !important;
              border-radius: 0 !important;
              box-shadow: none !important;
              overflow: visible !important;
            }

            .report-header {
              padding: 8px 14px !important;
            }

            .report-content {
              padding: 12px 14px !important;
            }

            .report-section {
              margin-bottom: 10px !important;
            }

            .patient-grid {
              padding: 10px !important;
              gap: 7px 14px !important;
            }

            .medicine-table-wrapper {
              overflow: visible !important;
              border-radius: 5px !important;
            }

            .report-divider {
              margin: 8px 0 !important;
            }

            .report-footer {
              padding-top: 10px !important;
            }

            tr {
              break-inside: avoid !important;
              page-break-inside: avoid !important;
            }

            thead {
              display: table-header-group;
            }

            .report-paper {
              break-inside: auto !important;
              page-break-inside: auto !important;
            }
          }
        `}
      </style>

    </div>
  );
}
