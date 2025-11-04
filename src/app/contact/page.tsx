export default function Contact() {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-4xl font-bold text-blue-700 mb-6">Contact Us</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-8">We’d love to hear from you! Send us your feedback or questions.</p>
      <form className="max-w-md mx-auto bg-white dark:bg-[#041427] p-6 rounded-2xl shadow-md space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 rounded-lg border dark:bg-gray-700" />
        <input type="email" placeholder="Your Email" className="w-full p-3 rounded-lg border dark:bg-gray-700" />
        <textarea placeholder="Your Message" className="w-full p-3 rounded-lg border dark:bg-gray-700" rows={4}></textarea>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">Send</button>
      </form>
    </section>
  );
}
