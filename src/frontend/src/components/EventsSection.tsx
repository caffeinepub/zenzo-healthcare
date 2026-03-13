import type { Event } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGetEventsByCategory } from "@/hooks/useQueries";
import { Building2, CalendarDays, MapPin } from "lucide-react";
import { motion } from "motion/react";

function formatDate(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function EventCard({ event, index }: { event: Event; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      data-ocid={`events.item.${index + 1}`}
    >
      <Card className="h-full shadow-card hover:shadow-glow transition-shadow duration-300 border-border">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-lg leading-snug">
              {event.title}
            </CardTitle>
            <Badge variant="secondary" className="shrink-0 text-xs">
              {event.category}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {event.description}
          </p>
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-foreground/70">
              <CalendarDays size={14} className="text-primary shrink-0" />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground/70">
              <MapPin size={14} className="text-primary shrink-0" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground/70">
              <Building2 size={14} className="text-primary shrink-0" />
              <span className="font-medium text-foreground">
                {event.partnerCompany}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function EventGrid({ category }: { category: string }) {
  const { data: events, isLoading } = useGetEventsByCategory(category);

  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        data-ocid="events.loading_state"
      >
        {[1, 2, 3].map((i) => (
          <Card key={i} className="h-60">
            <CardHeader>
              <Skeleton className="h-5 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!events || events.length === 0) {
    return (
      <div
        data-ocid="events.empty_state"
        className="text-center py-20 text-muted-foreground"
      >
        <CalendarDays size={40} className="mx-auto mb-4 opacity-40" />
        <p className="text-base">No {category} events at the moment.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event, i) => (
        <EventCard key={String(event.id)} event={event} index={i} />
      ))}
    </div>
  );
}

export default function EventsSection() {
  return (
    <section id="events" className="section-pad bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Health Events
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Our Sessions
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From International Women's Day wellness talks to executive health
            workshops — we bring expert health education to your office.
          </p>
        </motion.div>

        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="mb-8 mx-auto flex justify-center">
            <TabsTrigger value="upcoming" data-ocid="events.upcoming.tab">
              Upcoming Events
            </TabsTrigger>
            <TabsTrigger value="past" data-ocid="events.past.tab">
              Past Events
            </TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming">
            <EventGrid category="upcoming" />
          </TabsContent>
          <TabsContent value="past">
            <EventGrid category="past" />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
