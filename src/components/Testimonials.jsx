import React from "react";

const teamTestimonials = [
  {
    name: "Reza",
    role: "Web Developer",
    quote:
      "Saya bertanggung jawab membangun arsitektur website dan memastikan performanya optimal. Bekerja di AstroNova membuat saya terus belajar teknologi terbaru.",
  },
  {
    name: "Ibnu",
    role: "UI/UX Designer",
    quote:
      "Mendesain antarmuka yang menarik dan mudah digunakan adalah passion saya. Tim kami selalu berusaha menghadirkan pengalaman terbaik untuk pengguna.",
  },
  {
    name: "Dela",
    role: "Project Manager",
    quote:
      "Mengelola proyek di AstroNova berarti bekerja dengan tim yang solid dan penuh ide kreatif. Kami selalu fokus pada kualitas dan kepuasan klien.",
  },
  {
    name: "Aldo",
    role: "QA Engineer",
    quote:
      "Saya memastikan setiap fitur berjalan dengan baik tanpa bug. Memberikan produk yang stabil dan aman adalah prioritas saya.",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="px-6 py-20 bg-gray-900 text-center text-gray-200">
    <h2 className="text-4xl font-bold mb-12 text-blue-400">Apa Kata Tim Kami</h2>
    <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
      {teamTestimonials.map((item, index) => (
        <div
          key={index}
          className="bg-gray-800 p-8 rounded-xl shadow-lg transform hover:-translate-y-2 hover:scale-105 active:scale-95 transition duration-300"
        >
          <p className="text-gray-300 italic mb-4">“{item.quote}”</p>
          <p className="mt-4 font-semibold text-white">{item.name}</p>
          <p className="text-sm text-blue-400">{item.role}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
