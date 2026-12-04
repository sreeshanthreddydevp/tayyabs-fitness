
import { useState } from "react";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const text = `Hello Tayyab's Fitness Gym!

Name: ${form.name}
Phone: ${form.phone}
Message: ${form.message}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  }

  return (
    <section id="contact" className="bg-[#080808] py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        <div>
          <p className="text-red-500 font-bold tracking-widest">
            GET IN TOUCH
          </p>

          <h2 className="text-5xl font-black mt-3">
            START YOUR FITNESS JOURNEY
          </h2>

          <p className="text-gray-400 mt-5">
            Have questions about memberships or training?
            Send us an enquiry and our team will contact you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#151515] p-8 rounded-xl space-y-5"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-4 bg-black border border-gray-700 rounded-lg outline-none focus:border-red-500"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full p-4 bg-black border border-gray-700 rounded-lg outline-none focus:border-red-500"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            rows="4"
            className="w-full p-4 bg-black border border-gray-700 rounded-lg outline-none focus:border-red-500"
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-lg font-bold transition"
          >
            SEND ENQUIRY ON WHATSAPP
          </button>
        </form>

      </div>
    </section>
  );
}
