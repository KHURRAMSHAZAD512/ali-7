import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-[#041427] shadow-md py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        <Link href="/" className="text-2xl font-bold text-blue-600">🌎 ClimateTrends</Link>
        <div className="space-x-6">
          <Link href="/" className="hover:text-blue-500">Home</Link>
          <Link href="/about" className="hover:text-blue-500">About</Link>
          <Link href="/contact" className="hover:text-blue-500">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
