"use client";

import { motion } from "framer-motion";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import { fadeInUp } from "@/lib/animations";

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-muted text-sm font-medium text-muted-foreground mb-4">
              Get to Know Me
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              A developer and creative thinker passionate about building modern web applications, solving real-world problems, and creating meaningful digital experiences. Here's my story, skills, and professional journey.
            </p>
          </motion.div>
        </div>
      </section>

      <About />
      <Experience />
      <Skills />
    </motion.div>
  );
}
