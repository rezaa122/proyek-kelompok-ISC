import React from "react";

const Contact = () => (
  <section id="contact" className="px-6 py-20 bg-gray-950 text-center text-gray-200">
    <h2 className="text-4xl font-bold mb-12 text-blue-400">Hubungi Kami</h2>
    <form className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-xl shadow-lg space-y-6">
      <input
        type="text"
        placeholder="Nama Anda"
        className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition transform active:scale-95"
      />
      <input
        type="email"
        placeholder="Email Anda"
        className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition transform active:scale-95"
      />
      <textarea
        placeholder="Pesan Anda"
        rows="5"
        className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition transform active:scale-95"
      />
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transform transition active:scale-95"
      >
        Kirim Pesan
      </button>
    </form>
  </section>
);

export default Contact;
