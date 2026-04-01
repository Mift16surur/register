// components/ui/TabsIbs.tsx
export default function TabsIbs({ tabs, active, setActive }: any) {
  return (
    <div className="flex gap-2 mb-4">
      {tabs.map((t: string, i: number) => (
        <button
          key={i}
          onClick={() => setActive(i)}
          className={`px-3 py-1 rounded ${
            active === i ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
