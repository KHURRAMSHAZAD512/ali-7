import ClimateChart from "@/components/ClimateChart";
import CO2Chart from "@/components/CO2Chart";
import StatsCard from "@/components/StatsCard";

export default function Home() {
  return (
    <section className="py-20 px-6 text-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">🌍 Global Climate Dashboard</h1>
      <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 mb-12">
        Explore real-time climate data — temperature trends, CO₂ emissions, and more.
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
        <StatsCard title="Avg. Temp" value="15.6°C" />
        <StatsCard title="CO₂ Level" value="420 ppm" />
        <StatsCard title="Sea Level Rise" value="+3.4 mm/yr" />
      </div>

      <div className="space-y-12">
        <ClimateChart />
        <CO2Chart />
      </div>
    </section>
  );
}
