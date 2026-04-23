function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
        Asset Tracker PWA
      </h1>
      <p className="text-slate-400 text-lg max-w-md text-center">
        A modern monorepo setup with React, Express, Drizzle, and Tailwind CSS.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <h3 className="font-semibold text-emerald-400">Frontend</h3>
          <p className="text-sm text-slate-500">Vite + React + PWA</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <h3 className="font-semibold text-blue-400">Backend</h3>
          <p className="text-sm text-slate-500">Express + Drizzle</p>
        </div>
      </div>
    </div>
  );
}

export default App;
