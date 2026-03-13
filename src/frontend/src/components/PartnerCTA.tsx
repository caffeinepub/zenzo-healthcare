import { Button } from "@/components/ui/button";
import { Handshake, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";

const benefits = [
  {
    icon: Users,
    title: "Tailored Programs",
    desc: "Sessions designed around your team's specific health needs and company culture.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Impact",
    desc: "Track employee engagement, satisfaction, and wellness outcomes with our reporting.",
  },
  {
    icon: Handshake,
    title: "Seamless Coordination",
    desc: "End-to-end event management — from speaker booking to post-event follow-up.",
  },
];

export default function PartnerCTA() {
  return (
    <section className="section-pad bg-foreground grain-overlay">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold text-accent uppercase tracking-widest">
              Partnership Program
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mt-2 mb-6">
              Elevate Your
              <br />
              <span className="italic font-light text-accent">
                Workplace Wellbeing
              </span>
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 leading-relaxed">
              Join India's leading corporate wellness network. Zenzo Healthcare
              makes it easy to bring world-class health education to every
              employee, at every level.
            </p>
            <Button
              asChild
              size="lg"
              data-ocid="cta.get_in_touch.primary_button"
              className="bg-accent text-accent-foreground hover:opacity-90 font-semibold text-base px-8"
            >
              <a href="#contact">Get in Touch</a>
            </Button>
          </motion.div>

          <div className="space-y-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                className="flex gap-4 p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors"
                data-ocid={`cta.benefit.item.${i + 1}`}
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/30 flex items-center justify-center">
                  <b.icon size={18} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary-foreground mb-1">
                    {b.title}
                  </h4>
                  <p className="text-sm text-primary-foreground/60 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
