"use client";

interface DetailItemProps {
  label: string;
  value?: string | null;
  isLink?: boolean;
  className?: string;
}

export function DetailItem({ label, value, isLink, className = "" }: DetailItemProps) {
  return (
    <div className={className}>
      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">
        {label}
      </p>
      <p className={`text-xs font-semibold ${isLink ? "text-indigo-600" : "text-slate-700"}`}>
        {value || "-"}
      </p>
    </div>
  );
}
