import type { Speaker } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllSpeakers } from "@/hooks/useQueries";
import { motion } from "motion/react";

function getSpeakerPhoto(speaker: Speaker): string {
  if (speaker.name === "Dr. Anjali Kumar") {
    return "/assets/uploads/image-2.png";
  }
  return (
    speaker.photoUrl ||
    `https://api.dicebear.com/7.x/personas/svg?seed=${encodeURIComponent(speaker.name)}`
  );
}

function SpeakerCard({ speaker, index }: { speaker: Speaker; index: number }) {
  const photoSrc = getSpeakerPhoto(speaker);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55 }}
      data-ocid={`speakers.item.${index + 1}`}
    >
      <Card className="h-full shadow-sm border-border hover:shadow-md transition-all duration-300 group overflow-hidden">
        <div className="relative overflow-hidden h-64">
          <img
            src={photoSrc}
            alt={speaker.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <Badge className="bg-primary/90 text-primary-foreground text-xs mb-1">
              {speaker.specialty}
            </Badge>
          </div>
        </div>
        <CardContent className="pt-5 pb-6">
          <h3 className="text-lg font-bold text-foreground mb-2">
            {speaker.name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {speaker.bio}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function SpeakersSection() {
  const { data: speakers, isLoading } = useGetAllSpeakers();

  return (
    <section id="speakers" className="section-pad bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Expert Voices
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Speaker Spotlight
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            World-class health professionals who bring clarity, empathy, and
            evidence-based insights to corporate wellness sessions across India.
          </p>
        </motion.div>

        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="speakers.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-64 w-full rounded-none" />
                <CardContent className="pt-5 space-y-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {speakers?.map((speaker, i) => (
              <SpeakerCard
                key={String(speaker.id)}
                speaker={speaker}
                index={i}
              />
            ))}
          </div>
        )}

        {/* Dr. Anjali Kumar Feature - real photo + real event photo */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 rounded-3xl overflow-hidden bg-secondary/50 border border-border shadow-sm"
          data-ocid="speakers.featured.card"
        >
          <div className="flex flex-col md:flex-row">
            <div className="md:w-80 shrink-0">
              <img
                src="/assets/uploads/image-2.png"
                alt="Dr. Anjali Kumar"
                className="w-full h-72 md:h-full object-cover object-top"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <Badge className="w-fit bg-accent/20 text-accent mb-4 border border-accent/30">
                Featured Speaker
              </Badge>
              <h3 className="text-3xl font-bold mb-2">Dr. Anjali Kumar</h3>
              <p className="text-primary font-semibold mb-4">
                Women's Health &amp; Preventive Care
              </p>
              <p className="text-foreground/75 leading-relaxed mb-6">
                Dr. Anjali Kumar's insights were incredibly valuable at the
                Flipkart Bijwasan International Women's Day health session. Her
                ability to simplify complex health topics made the session both
                engaging and empowering. Her expertise in women's health has
                touched thousands of professionals across India.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Women's Health",
                  "Preventive Care",
                  "Mental Wellness",
                  "Nutrition",
                ].map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Real event photo - Flipkart IWD session */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 rounded-3xl overflow-hidden border border-border shadow-sm"
        >
          <div className="relative">
            <img
              src="/assets/uploads/WhatsApp-Image-2026-03-06-at-16.20.58-1.jpeg"
              alt="Dr. Anjali Kumar with the Flipkart team at the International Women's Day health session"
              className="w-full h-80 md:h-96 object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-8 right-8">
              <Badge className="bg-accent text-white mb-2 text-xs">
                Past Event
              </Badge>
              <h4 className="text-white text-xl font-bold">
                International Women's Day Health Session — Flipkart Bijwasan
              </h4>
              <p className="text-white/75 text-sm mt-1">
                Dr. Anjali Kumar with the Flipkart team after a successful
                corporate wellness session.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
