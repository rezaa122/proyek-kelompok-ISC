import React from "react";
import { FaLaptopCode, FaPaintBrush, FaCogs } from "react-icons/fa";

const Services = () => (
  <section id="services" className="px-6 py-20 bg-gray-950 text-center text-gray-200">
    <h2 className="text-4xl font-bold mb-12 text-blue-400">Layanan Kami</h2>

    {/* Bagian Layanan */}
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {[
        {
          icon: <FaLaptopCode className="text-5xl text-blue-500 mb-6 mx-auto" />,
          title: "Web Development",
          desc: "Pengembangan website modern yang responsif, cepat, dan aman sesuai kebutuhan bisnis Anda."
        },
        {
          icon: <FaPaintBrush className="text-5xl text-pink-400 mb-6 mx-auto" />,
          title: "UI/UX Design",
          desc: "Desain antarmuka yang memikat dan pengalaman pengguna yang intuitif untuk meningkatkan keterlibatan."
        },
        {
          icon: <FaCogs className="text-5xl text-green-400 mb-6 mx-auto" />,
          title: "Maintenance & Support",
          desc: "Layanan pemeliharaan berkelanjutan, optimasi performa, dan dukungan teknis untuk menjaga website Anda tetap unggul."
        }
      ].map((service, idx) => (
        <div
          key={idx}
          className="bg-gray-800 p-8 rounded-xl shadow-lg transform hover:-translate-y-2 hover:scale-105 active:scale-95 transition duration-300"
        >
          {service.icon}
          <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
          <p className="text-gray-400">{service.desc}</p>
        </div>
      ))}
    </div>

    {/* Bagian Portofolio */}
    <h3 className="text-3xl font-bold mt-20 mb-8 text-blue-400">Portofolio</h3>
    <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

      {/* Portofolio 1 */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-pink-400/30 transition duration-300">
        <h4 className="text-2xl font-semibold text-pink-400 mb-4">Z-Fashion (UI/UX)</h4>
        <a href="https://figma.com/proto/z-fashion" target="_blank" rel="noopener noreferrer">
          <img src="/z-fashion.png" alt="Z-Fashion UI UX" className="rounded-lg mb-3 mx-auto hover:opacity-80 transition duration-300" />
        </a>
        <p className="text-gray-400">Desain UI/UX aplikasi fashion elegan.</p>
      </div>

      {/* Portofolio 2 */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-red-400/30 transition duration-300">
        <h4 className="text-2xl font-semibold text-red-400 mb-4">Buahnesia (UI/UX)</h4>
        <a href="https://figma.com/proto/buahnesia" target="_blank" rel="noopener noreferrer">
          <img src="/Buahnesia.png" alt="Buahnesia UI UX" className="rounded-lg mb-3 mx-auto hover:opacity-80 transition duration-300" />
        </a>
        <p className="text-gray-400">Desain aplikasi belanja buah yang fresh dan informatif.</p>
      </div>

      {/* Portofolio 3 */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-yellow-400/30 transition duration-300">
        <h4 className="text-2xl font-semibold text-yellow-300 mb-4">Kedai Kopi (Web)</h4>
        <a href="https://example.com/kedai-kopi" target="_blank" rel="noopener noreferrer">
          <img src="/kedai.png" alt="Kedai Kopi Web" className="rounded-lg mb-3 mx-auto hover:opacity-80 transition duration-300" />
        </a>
        <p className="text-gray-400">Website menu kedai kopi dengan desain profesional.</p>
      </div>

      {/* Portofolio 4 */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-green-400/30 transition duration-300">
        <h4 className="text-2xl font-semibold text-green-400 mb-4">OLX Clone (Web)</h4>
        <a href="https://example.com/olx-clone" target="_blank" rel="noopener noreferrer">
          <img src="/olx.png" alt="OLX Clone Web" className="rounded-lg mb-3 mx-auto hover:opacity-80 transition duration-300" />
        </a>
        <p className="text-gray-400">Situs jual beli mirip OLX dengan tampilan responsif.</p>
      </div>

    </div>
  </section>
);

export default Services;
