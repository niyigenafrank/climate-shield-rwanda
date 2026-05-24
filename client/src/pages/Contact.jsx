import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const { lang } = useLanguage();
  const isRw = lang === "KIN";

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-2">{isRw ? "Twandikire" : "Contact Us"}</h1>
        <p className="text-sm text-gray-500 mb-8">{isRw ? "Ufite ikibazo, igitekerezo cyangwa ushaka ubufasha?" : "Have a question, suggestion, or need help?"}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {[
              { icon: "📍", title: isRw ? "Aho Turi" : "Address", text: isRw ? "Kigali, Rwanda — KN 5 Rd" : "Kigali, Rwanda — KN 5 Rd" },
              { icon: "📧", title: "Email", text: "info@climaterwandashield.gov.rw" },
              { icon: "📞", title: isRw ? "Terefone" : "Phone", text: "+250 788 000 123" },
              { icon: "🕐", title: isRw ? "Amasaha" : "Hours", text: isRw ? "Kuwa Mbere — Kuwa Gatanu: 7:00 — 17:00" : "Mon — Fri: 7:00 AM — 5:00 PM" },
            ].map((item) => (
              <div key={item.title} className="flex items-start space-x-3">
                <span className="text-xl mt-0.5">{item.icon}</span>
                <div>
                  <h4 className="font-semibold text-[#1F2937] text-sm">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <span className="text-4xl">✅</span>
                <h3 className="text-xl font-semibold text-emerald-800 mt-4">{isRw ? "Ubutumwa Bwoherejwe!" : "Message Sent!"}</h3>
                <p className="text-emerald-600 text-sm mt-2">{isRw ? "Tuzagusubiza vuba." : "We'll get back to you shortly."}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder={isRw ? "Izina Ryawe" : "Your Name"} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#1F2937] placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all" />
                <input type="email" placeholder={isRw ? "Imeyili Yawe" : "Your Email"} required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#1F2937] placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all" />
                <input type="text" placeholder={isRw ? "Icyo Ushaka Kuvuga" : "Subject"} required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#1F2937] placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all" />
                <textarea placeholder={isRw ? "Ubutumwa Bwawe" : "Your Message"} required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#1F2937] placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all resize-none" />
                <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-2.5 rounded-xl text-sm font-semibold transition-all">
                  {isRw ? "Ohereza Ubutumwa" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
