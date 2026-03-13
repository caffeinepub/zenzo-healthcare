import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background - real Indian corporate wellness event */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-india-wellness.dim_1400x700.jpg"
          alt="Corporate wellness event India"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/85 via-foreground/65 to-primary/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-10 md:right-24 w-72 h-72 rounded-full border border-white/10 hidden lg:block" />
      <div className="absolute top-1/3 right-16 md:right-32 w-48 h-48 rounded-full border border-white/10 hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <Heart size={16} className="text-accent fill-current" />
            <span className="text-sm font-medium text-white/80 tracking-widest uppercase">
              India's Corporate Wellness Experts
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Empowering
            <br />
            <span className="italic font-light text-accent">Corporate</span>
            <br />
            Wellness
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl leading-relaxed">
            Bringing expert health sessions, specialist speakers, and
            transformative wellness programs directly to your workplace across
            India. Invest in your team's wellbeing.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              data-ocid="hero.explore_events.primary_button"
              className="bg-white text-foreground hover:bg-white/90 font-semibold text-base px-8"
            >
              <a href="#events">
                Explore Events <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              data-ocid="hero.partner.secondary_button"
              className="border-white/60 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm font-semibold text-base px-8"
            >
              <a href="#contact">Partner With Us</a>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/50 tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
