import React from "react";

const About = () => (
  <section id="about" className="px-6 py-20 bg-gray-900 text-center text-gray-200">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-blue-400">Tentang Kami</h2>
      <p className="text-lg leading-relaxed mb-8">
        AstroNova adalah startup IT yang berdedikasi untuk membantu bisnis
        membangun kehadiran digital yang kuat. Kami ahli dalam{" "}
        <span className="text-white font-semibold">pengembangan web modern</span>{" "}
        dan{" "}
        <span className="text-white font-semibold">desain UI/UX yang memikat</span>,
        menghadirkan solusi inovatif yang selaras dengan kebutuhan pengguna.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {["Visi Kami", "Misi Kami", "Nilai Kami"].map((title, idx) => (
          <div
            key={idx}
            className="bg-gray-800 rounded-xl p-6 shadow-md transform hover:scale-105 active:scale-95 transition"
          >
            <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
            <p className="text-gray-400 text-sm">
              {title === "Visi Kami"
                ? "Menjadi mitra teknologi terpercaya yang membantu bisnis berkembang melalui inovasi digital."
                : title === "Misi Kami"
                ? "Memberikan layanan pengembangan web dan desain UI/UX yang efektif, cepat, dan berkualitas."
                : "Inovasi, kualitas, dan kolaborasi adalah fondasi setiap proyek yang kami kerjakan."}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
