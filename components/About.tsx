"use client";

import { motion } from "framer-motion";
import { User, Mail, MapPin, Calendar, Briefcase, Code2, Users, CheckCircle } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const personalInfo = [
  { icon: User, label: "Name", value: "Moshiur Rahman" },
  { icon: Mail, label: "Email", value: "shetumoshiurrahman@gmail.com" },
  { icon: MapPin, label: "Location", value: " Dhaka, Bangladesh" },
  { icon: Calendar, label: "Experience", value: "5+ Years" },
];

const stats = [
  { icon: Code2, value: "20+", label: "Projects Completed" },
  { icon: Briefcase, value: "5+", label: "Years Experience" },
  { icon: Users, value: "30+", label: "Happy Clients" },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-muted text-sm font-medium text-muted-foreground mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Know Who <span className="text-gradient">I Am</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A Full Stack Developer and Graphic Designer combining technical expertise with creativity to build practical and user-friendly digital solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Bio Card */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeInUp}
              className="bg-card border border-border rounded-2xl p-8 h-full"
            >
              <h3 className="text-2xl font-bold mb-6">Short Bio</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Hello! I'm Moshiur Rahman, a Full Stack Developer and Professional Graphic Designer from Bangladesh. I specialize in building dynamic, scalable, and user-friendly web applications using PHP, Laravel, JavaScript, React, and Next.js.
                </p>
                <p>
                  With over 5+ years of experience in web development and 7+ years of experience in graphic design, I have worked on various projects, including e-commerce platforms, business management systems, inventory solutions, and educational platforms.
                </p>
                <p>
                  My development approach focuses on clean code, performance optimization, responsive interfaces, and efficient database management. I enjoy understanding business requirements and transforming ideas into functional digital products.
                </p>
                <p>
                  Alongside software development, I have a strong background in visual communication, branding, UI design, and creative problem-solving. I also have an interest in Artificial Intelligence, Deep Learning, and emerging technologies.
                </p>
                <p>
                  I believe in continuous learning, creative thinking, and building solutions that deliver real value.
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-8 pt-8 border-t border-border">
                <h4 className="font-semibold mb-4">Highlights</h4>
                <div className="flex flex-wrap gap-3">
                  {["Creative Thinker", "Problem Solver", "Team Player", "Fast Learner", "Detail Oriented"].map(
                    (trait) => (
                      <span
                        key={trait}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-full"
                        style={{
                          backgroundColor: `hsl(var(--muted))`,
                          color: `hsl(var(--muted-foreground))`
                        }}
                      >
                        <CheckCircle size={14} style={{ color: `hsl(var(--secondary))` }} />
                        {trait}
                      </span>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Info & Stats */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Personal Info Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-card border border-border rounded-2xl p-8 hover-lift"
            >
              <h3 className="text-xl font-bold mb-6">Personal Info</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {personalInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: `hsl(var(--muted))` }}
                      >
                        <Icon size={20} style={{ color: `hsl(var(--primary))` }} />
                      </div>
                      <div style={{ width: "200px" }}>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        <p style={{ position: "relative", display: "block", overflowX: "scroll" }} className="font-medium">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    variants={fadeInUp}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-colors"
                  >
                    <div
                      className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4"
                      style={{ backgroundColor: `hsl(var(--primary) / 0.1)` }}
                    >
                      <Icon size={24} style={{ color: `hsl(var(--primary))` }} />
                    </div>
                    <div className="text-3xl font-bold text-gradient mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
