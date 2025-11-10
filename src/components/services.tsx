"use client";
import { motion } from "framer-motion";
import { Coffee, Layers, Sparkles } from "lucide-react";

export default function Services() {
  const items = [
    {
      icon: <Coffee className="w-10 h-10 text-[#ff4d2d]" />,
      title: "تصميم الأكواب المخصصة",
      desc: "نحوّل فكرتك إلى تصميم فريد يعكس هوية علامتك التجارية بأناقة عالية.",
    },
    {
      icon: <Sparkles className="w-10 h-10 text-[#ff4d2d]" />,
      title: "طباعة عالية الجودة",
      desc: "نستخدم أحدث تقنيات الطباعة لضمان وضوح التفاصيل وثبات الألوان في كل كوب.",
    },
    {
      icon: <Layers className="w-10 h-10 text-[#ff4d2d]" />,
      title: "أحجام وأنواع متعددة",
      desc: "نوفر جميع المقاسات للأكواب الساخنة والباردة بخامات ممتازة وصديقة للبيئة.",
    },
  ];

  return (
    <section
      id="services"
      dir="rtl"
      className="relative w-full py-32 bg-linear-to-b from-white to-[#f5f5f5] text-black overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,77,45,0.08),transparent_70%)]" />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-[#111]">
            خدماتنا
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            حلول متكاملة لتصميم وطباعة الأكواب الورقية بأعلى مستويات الجودة
            والاحترافية.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="w-20 h-[3px] bg-[#ff4d2d] rounded-full"></span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {items.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 1 }}
              className="relative group bg-white/70 backdrop-blur-md rounded-3xl p-10 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_rgba(255,77,45,0.15)] border border-white/50 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="mb-6 flex justify-center md:justify-start">
                <div className="bg-[#ff4d2d]/10 p-4 rounded-2xl group-hover:bg-[#ff4d2d]/20 transition">
                  {s.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#111] group-hover:text-[#ff4d2d] transition">
                {s.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">{s.desc}</p>
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-linear-to-br from-[#ff4d2d]/5 to-transparent pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
