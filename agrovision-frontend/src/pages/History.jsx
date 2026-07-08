import Navbar from "../components/Navbar";

export default function History() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="py-20 px-6 pt-32">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight text-slate-800 mb-4">
            Analysis History
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Coming soon: View your past disease detections and analysis reports
          </p>
        </div>
      </section>
    </div>
  );
}
