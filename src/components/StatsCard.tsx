export default function StatsCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-white dark:bg-[#041427] p-6 rounded-2xl shadow-md text-center">
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">{title}</h3>
      <p className="text-2xl font-bold text-blue-600 mt-2">{value}</p>
    </div>
  );
}
