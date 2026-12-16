export function meta() {
  return [
    { title: "SQMUSIC | 404" },
    { name: "description", content: "Not found" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function AdminFake() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-2xl md:text-3xl font-light tracking-tight mb-4">
        Nah.. not for you :(
      </p>
      <p className="text-sm opacity-30">404 · nothing to see here</p>
    </div>
  );
}
