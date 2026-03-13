import type { Testimonial } from "@/backend";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllTestimonials } from "@/hooks/useQueries";
import { Quote } from "lucide-react";
import { motion } from "motion/react";

function TestimonialCard({
  testimonial,
  index,
}: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55 }}
      data-ocid={`partners.item.${index + 1}`}
    >
      <Card className="h-full shadow-card border-border hover:shadow-glow transition-shadow duration-300 bg-card">
        <CardContent className="pt-6 space-y-4">
          <Quote size={28} className="text-primary opacity-60" />
          <blockquote className="text-foreground/85 leading-relaxed text-[0.95rem] italic">
            "{testimonial.quote}"
          </blockquote>
          <div className="pt-2 border-t border-border">
            <p className="font-semibold text-foreground text-sm">
              {testimonial.contactPerson}
            </p>
            <p className="text-xs text-primary font-medium mt-0.5">
              {testimonial.companyName}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Event: {testimonial.eventTitle}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function PartnershipsSection() {
  const { data: testimonials, isLoading } = useGetAllTestimonials();

  return (
    <section id="partners" className="section-pad bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            What Our Partners Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Zenzo Healthcare partners with leading organisations to deliver
            impactful health sessions. Here's what our corporate partners share
            about their experience.
          </p>
        </motion.div>

        {isLoading ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="partners.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="pt-6 space-y-3">
                  <Skeleton className="h-6 w-8" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials?.map((t, i) => (
              <TestimonialCard key={String(t.id)} testimonial={t} index={i} />
            ))}
          </div>
        )}

        {/* Highlighted Flipkart testimonial banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-primary rounded-2xl p-8 md:p-12 grain-overlay"
          data-ocid="partners.featured.card"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <Quote size={40} className="text-primary-foreground/40 shrink-0" />
            <div>
              <p className="text-xl md:text-2xl text-primary-foreground/90 italic leading-relaxed mb-6">
                "Thank you for organizing the health session for International
                Women's Day at our Flipkart Bijwasan office. The coordination
                was seamless, and the topics covered were highly relevant. We
                appreciate the effort put into making this event both
                informative and welcoming."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-primary-foreground/30" />
                <div>
                  <p className="font-semibold text-primary-foreground">
                    HR Leadership Team
                  </p>
                  <p className="text-sm text-primary-foreground/70">
                    Flipkart Bijwasan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
