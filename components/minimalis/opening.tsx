
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Lock } from "lucide-react";
import { useEffect, useState } from "react";

type OpeningProps = {
  bride: string;
  groom: string;
  guest?: string;
  date: string;
  onOpen: () => void;
};

export default function Opening({
  bride,
  groom,
  guest,
  date,
  onOpen,
}: OpeningProps) {
  const [opened, setOpened] = useState(false);

  const formattedDate = date
    ? new Date(date).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  useEffect(() => {
    document.body.style.overflow = opened ? "auto" : "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);

    setTimeout(() => {
      onOpen();
    }, 500);
  };

  const initials = `${groom?.charAt(0) || "G"} & ${bride?.charAt(0) || "B"}`;

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[600px] items-center justify-center overflow-hidden bg-[#F8F5EF]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#fffdf9_0%,#F1EDE5_100%)]" />

      {/* Decorative frame */}
      <div className="pointer-events-none absolute inset-4 border border-[#B58B50]/40 md:inset-8">
        <div className="absolute inset-1 border border-[#B58B50]/20" />
      </div>

      {/* Decorative circles */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-[#B58B50]/25 md:-left-40 md:-top-40 md:h-[500px] md:w-[500px]" />

      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full border border-[#B58B50]/25 md:-right-40 md:-bottom-40 md:h-[500px] md:w-[500px]" />

      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-[#B58B50]/10" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-5xl px-6 text-center text-[#3D3832]">

        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs uppercase tracking-[7px] text-[#B58B50] md:text-sm"
        >
          THE WEDDING OF
        </motion.p>

        {/* Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mx-auto mt-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#B58B50]/60 md:mt-3 md:h-20 md:w-20"
        >
          <span className="font-serif text-3xl text-[#B58B50] md:text-3xl">
            {initials}
          </span>
        </motion.div>

        {/* Couple names */}
        <motion.h1
          layout
          className="mt-7 break-words font-serif text-4xl leading-tight text-[#3D3832] sm:text-5xl md:mt-3 md:text-5xl lg:text-6xl"
        >
          {groom}
        </motion.h1>

        <motion.p
          layout
          className="my-3 font-serif text-4xl italic text-[#B58B50] md:my-1 md:text-4xl"
        >
          &
        </motion.p>

        <motion.h1
          layout
          className="break-words font-serif text-4xl leading-tight text-[#3D3832] sm:text-5xl md:text-5xl lg:text-6xl"
        >
          {bride}
        </motion.h1>

        {/* Opening / Hero */}
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="opening"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mx-auto mt-7 h-px w-16 bg-[#B58B50] md:mt-4" />

              <p className="mt-7 text-sm tracking-wide text-[#928678] md:mt-3 md:text-sm">
                Kepada Yth.
              </p>

              <h2 className="mt-3 break-words font-serif text-2xl text-[#3D3832] md:mt-1 md:text-2xl">
                {guest || "Tamu Undangan"}
              </h2>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleOpen}
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#B58B50] px-9 py-4 text-sm text-white shadow-lg transition-all hover:bg-[#9F7841] md:mt-5 md:px-9 md:py-3"
              >
                <Lock size={17} />
                Buka Undangan
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="mt-12 text-base tracking-wide text-[#928678] md:text-xl">
                {formattedDate}
              </p>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                className="mt-12 flex flex-col items-center"
              >
                <ChevronDown
                  size={34}
                  className="text-[#B58B50]"
                />

                <p className="mt-2 text-xs uppercase tracking-[5px] text-[#928678]">
                  Scroll Down
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
