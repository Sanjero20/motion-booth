import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Camera,
  Radio,
} from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent } from "@/components/ui/card";

import MetricCard from "@/components/shared/MetricCard";
import PageHeading from "@/components/shared/PageHeading";

import useDashboardStats from "@/features/dashboard/hooks/useDashboardStats";
import useDashboardEvents from "@/features/dashboard/hooks/useDashboardEvents";
import useRecentSessions from "@/features/dashboard/hooks/useRecentSessions";

import EventCard from "@/features/events/components/EventCard";
import { useState } from "react";
import OutputPreview from "@/features/event-outputs/components/OutputPreview";

function DashboardPage() {
  const [hoveredOutputId, setHoveredOutputId] = useState<string | null>(null);

  const { data: stats } = useDashboardStats();
  const { data: events } = useDashboardEvents();
  const { data: recentSessions } = useRecentSessions();

  return (
    <div className="space-y-4">
      <PageHeading
        eyebrow={"Dashboard"}
        title={"Hi, there!"}
        description="Your events, sessions and prints at a glance."
      />

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Events"
          icon={Calendar}
          value={stats?.totalEvents ?? 0}
          description="All created events"
        />
        <MetricCard
          title="Active Events"
          icon={Radio}
          value={stats?.activeEvents ?? 0}
          description="Currently ongoing"
        />
        <MetricCard
          title="Completed Events"
          icon={CalendarCheck}
          value={stats?.completedEvents ?? 0}
          description="Past events"
        />
        <MetricCard
          title="Total Sessions"
          icon={Camera}
          value={stats?.totalSessions ?? 0}
          description="Total booth sessions"
        />
      </section>

      {/* Actice Events */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Actice events</h3>

          <Link
            to="/events"
            className="text-muted-foreground hover:text-primary flex items-center gap-1 text-sm transition-colors"
          >
            View all
            <ArrowRight size={16} />
          </Link>
        </div>

        <Card>
          <CardContent className="space-y-4">
            {events &&
              events.map((event) => <EventCard key={event.id} event={event} />)}
          </CardContent>
        </Card>
      </section>

      {/* Recent Sessions */}
      {recentSessions && recentSessions?.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between">
            <h3 className="text-base font-semibold">Recent sessions</h3>
            <Link
              to="/events"
              className="text-muted-foreground hover:text-primary flex items-center gap-1 text-sm transition-colors"
            >
              View all
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {recentSessions.map((session) => (
              <OutputPreview
                output={session}
                aspectRatio={6 / 4}
                isHovered={hoveredOutputId === session.id}
                onHover={() => setHoveredOutputId(session.id)}
                onLeave={() => setHoveredOutputId(null)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default DashboardPage;
