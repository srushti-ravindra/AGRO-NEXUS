import Navbar from "../components/Navbar";

export default function Pest() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="py-20 px-6 pt-32">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight text-slate-800 mb-4">
            Pest Management
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Coming soon: AI-powered pest prediction and control recommendations
          </p>
        </div>
      </section>
    </div>
  );
}
