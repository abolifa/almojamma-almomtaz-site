import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black text-white"
    >
      <svg
        className="absolute -bottom-1 left-0 w-full"
        viewBox="0 0 1440 420"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#ffffff"
          d="M0,288 C240,360 480,360 720,280 C960,200 1200,200 1440,280 L1440,420 L0,420 Z"
        />
      </svg>

      <div className="container mx-auto px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2 text-center space-y-4">
          <motion.h1
            className="text-4xl md:text-5xl font-black leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            المجمع الممتاز
          </motion.h1>
          <motion.h2
            className="text-3xl md:text-4xl font-semibold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 1 }}
          >
            لصناعة الأكواب الورقية
          </motion.h2>
          <motion.p
            className="text-lg text-gray-300 leading-relaxed max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            ننتج أكواب ورقية فاخرة بتصاميم مخصصة تعكس هوية علامتكم التجارية
            بأعلى جودة.
          </motion.p>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            className="inline-block mt-2 px-10 py-4 bg-[#ff4d2d] text-white font-semibold rounded-full shadow-lg hover:bg-[#ff3311] transition"
          >
            إعرف المزيد
          </motion.a>
        </div>

        <motion.div
          className="md:w-1/2 flex justify-center md:justify-center"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <img
            src="/images/cup.png"
            alt="Cup"
            className="w-56 md:w-72 rotate-10 drop-shadow-[0_0_40px_rgba(255,255,255,0.25)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
