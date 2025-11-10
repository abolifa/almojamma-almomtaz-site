"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setSent(false);

    try {
      const response = await fetch(
        "https://eratech.com.ly/almojammaalmomtaz.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
          }).toString(),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setSent(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-32 bg-black text-white overflow-hidden"
    >
      <div className="container relative z-10 mx-auto px-6 max-w-6xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">تواصل معنا</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            تواصل معنا لأي استفسار أو لطلب عرض سعر — يسعدنا خدمتكم على مدار
            الأسبوع.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="w-20 h-[3px] bg-[#ff4d2d] rounded-full"></span>
          </div>
        </motion.div>

        {/* Layout */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col h-full bg-white/5 backdrop-blur-md backdrop-saturate-150 p-8 rounded-2xl border border-white/10 shadow-lg"
          >
            <div className="flex-1 flex flex-col space-y-6 w-full h-full">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-[#ff4d2d]">
                  معلومات التواصل
                </h3>
                <ul className="space-y-5 text-gray-300 text-lg">
                  <li className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#ff4d2d]" />
                    <span>زليتن، ليبيا</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#ff4d2d]" />
                    <a href="tel:+218914055005" className="underline" dir="ltr">
                      +218 91 405 5005
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#ff4d2d]" />
                    <a
                      href="mailto:info@almojammaalmomtaz.com.ly"
                      className="underline"
                    >
                      info@almojammaalmomtaz.com.ly
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-10 flex-1">
                <iframe
                  title="Map"
                  className="w-full h-full rounded-2xl border border-white/10"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1725.4!2d14.516839!3d32.488017!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a886bc0e4d49a3%3A0x9b0b0b0b0b0b0b0b!2s32.488017%2C%2014.516839!5e0!3m2!1sar!2sly!4v1731258300000!5m2!1sar!2sly"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col h-full justify-between bg-white/5 backdrop-blur-md backdrop-saturate-150 p-8 rounded-2xl border border-white/10 shadow-lg space-y-6"
          >
            <div className="flex-1 space-y-6">
              <div>
                <label className="block mb-2 font-semibold text-gray-200">
                  الاسم الكامل
                </label>
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl bg-black/30 text-white border border-white/20 p-3 focus:outline-none focus:border-[#ff4d2d] transition-colors"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-200">
                  البريد الإلكتروني
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl bg-black/30 text-white border border-white/20 p-3 focus:outline-none focus:border-[#ff4d2d] transition-colors"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-200">
                  رقم الهاتف
                </label>
                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-black/30 text-white border border-white/20 p-3 focus:outline-none focus:border-[#ff4d2d] transition-colors"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-200">
                  الرسالة
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl bg-black/30 text-white border border-white/20 p-3 focus:outline-none focus:border-[#ff4d2d] transition-colors resize-none"
                ></textarea>
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className={`w-full py-4 font-semibold rounded-xl shadow-lg transition-all ${
                loading
                  ? "bg-gray-600 cursor-wait"
                  : "bg-[#ff4d2d] hover:bg-[#ff3311]"
              }`}
            >
              {loading
                ? "جاري الإرسال..."
                : sent
                ? "✅ تم الإرسال بنجاح"
                : error
                ? "حدث خطأ! حاول مجددًا"
                : "إرسال الرسالة"}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
