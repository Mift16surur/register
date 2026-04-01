// components/cards/CardPasien.tsx

import { RanapPasien } from "../../types/ranap.type";
import {
  User,
  Stethoscope,
  Building2,
  CheckCircle2,
  Clock,
} from "lucide-react";

const unitColorMap: Record<string, { bg: string; text: string; dot: string }> =
  {
    ICU: {
      bg: "bg-red-50 dark:bg-red-950/30",
      text: "text-red-600 dark:text-red-400",
      dot: "bg-red-500",
    },
    ICCU: {
      bg: "bg-red-50 dark:bg-red-950/30",
      text: "text-red-600 dark:text-red-400",
      dot: "bg-red-500",
    },
    NICU: {
      bg: "bg-orange-50 dark:bg-orange-950/30",
      text: "text-orange-600 dark:text-orange-400",
      dot: "bg-orange-500",
    },
    PICU: {
      bg: "bg-orange-50 dark:bg-orange-950/30",
      text: "text-orange-600 dark:text-orange-400",
      dot: "bg-orange-500",
    },
    Bedah: {
      bg: "bg-purple-50 dark:bg-purple-950/30",
      text: "text-purple-600 dark:text-purple-400",
      dot: "bg-purple-500",
    },
    Interna: {
      bg: "bg-blue-50 dark:bg-blue-950/30",
      text: "text-blue-600 dark:text-blue-400",
      dot: "bg-blue-500",
    },
    Anak: {
      bg: "bg-sky-50 dark:bg-sky-950/30",
      text: "text-sky-600 dark:text-sky-400",
      dot: "bg-sky-500",
    },
    Kebidanan: {
      bg: "bg-pink-50 dark:bg-pink-950/30",
      text: "text-pink-600 dark:text-pink-400",
      dot: "bg-pink-500",
    },
  };

const defaultColor = {
  bg: "bg-slate-50 dark:bg-slate-800/50",
  text: "text-slate-600 dark:text-slate-400",
  dot: "bg-slate-400",
};

const statusMap: Record<string, { label: string; bg: string; text: string }> = {
  DIRAWAT: {
    label: "Dirawat",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
  },
  SELESAI: {
    label: "Selesai",
    bg: "bg-green-50 dark:bg-green-950/30",
    text: "text-green-600 dark:text-green-400",
  },
  OBSERVASI: {
    label: "Observasi",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    text: "text-amber-600 dark:text-amber-400",
  },
};

export default function CardPasien({
  data,
  onSelesai,
}: {
  data: RanapPasien;
  onSelesai?: (id: string) => void;
}) {
  const unitColor = unitColorMap[data.unit] ?? defaultColor;
  const statusStyle = statusMap[data.status] ?? statusMap["DIRAWAT"];

  // Inisial nama untuk avatar
  const initials = data.nama
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="group bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-gray-700 transition-all duration-200 overflow-hidden">
      {/* Top accent bar warna sesuai unit */}
      <div className={`h-1 w-full ${unitColor.dot}`} />

      <div className="p-4 space-y-3">
        {/* Header: Avatar + Nama + Status */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Avatar inisial */}
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                {initials}
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                {data.nama}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                ID: {data.id.slice(0, 8).toUpperCase()}
              </p>
            </div>
          </div>

          {/* Badge status */}
          <span
            className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${statusStyle.bg} ${statusStyle.text}`}
          >
            {statusStyle.label}
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100 dark:border-gray-800" />

        {/* Info diagnosa & unit */}
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Stethoscope className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {data.diagnosa}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-md ${unitColor.bg} ${unitColor.text}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${unitColor.dot}`} />
              {data.unit}
            </span>
          </div>
        </div>

        {/* Tombol Selesai */}
        {onSelesai && data.status !== "SELESAI" && (
          <button
            onClick={() => onSelesai(data.id)}
            className="w-full mt-1 flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 rounded-lg transition-colors shadow-sm"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Tandai Selesai
          </button>
        )}

        {/* Jika sudah selesai */}
        {data.status === "SELESAI" && (
          <div className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-100 dark:border-green-900">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Perawatan Selesai
          </div>
        )}
      </div>
    </div>
  );
}
