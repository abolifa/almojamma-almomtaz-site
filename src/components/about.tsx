"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      dir="rtl"
      className="relative w-full py-28 md:py-36 bg-white text-black overflow-hidden"
    >
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.05),transparent_70%)]" />

      <div className="container relative z-10 mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Text Side */}
        <div className="md:w-1/2 text-center md:text-right space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl font-black text-[#111]"
          >
            من نحن
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-lg md:text-xl leading-relaxed text-gray-700 text-justify"
          >
            تأسس <strong>المجمع الممتاز لصناعة الأكواب الورقية</strong> في عام
            2016 ليكون أحد رواد تصنيع الأكواب الورقية في ليبيا، مستندًا إلى
            معايير الجودة العالمية والابتكار في التصميم. نحرص على تقديم منتجات
            تجمع بين الجمال والمتانة، مع إمكانيات تخصيص كاملة تلبي احتياجات
            المقاهي، المطاعم، والجهات التجارية المختلفة.
          </motion.p>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05 }}
            className="inline-block mt-4 px-10 py-4 bg-[#ff4d2d] text-white font-semibold rounded-full shadow-lg hover:bg-[#ff3311] transition"
          >
            اكتشف خدماتنا
          </motion.a>
        </div>

        {/* Image Side */}
        <motion.div
          className="md:w-1/2 flex justify-center md:justify-start"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <img
            src="/images/cups.png"
            alt="About Image"
            className="w-[85%] md:w-[90%]"
          />
        </motion.div>
      </div>
    </section>
  );
}
