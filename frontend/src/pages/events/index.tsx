import { useState } from "react";
import { Link } from "react-router";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import PageHeading from "@/components/shared/PageHeading";
import EventCard from "@/features/events/components/EventCard";
import { useEvents, type EventStatus } from "@/features/events/hooks/useEvents";

function EventsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const status = activeTab === "all" ? undefined : (activeTab as EventStatus);

  const { data: events = [], isLoading, isFetching } = useEvents(status);

  const hasEvents = events.length > 0;

  return (
    <div className="space-y-4">
      <section className="flex items-end justify-between">
        <PageHeading
          eyebrow="Your Workspace"
          title="Your Events"
          description="Manage your events and keep track of every booth session."
        />

        <Button nativeButton={false} render={<Link to="/events/new" />}>
          Create event
        </Button>
      </section>

      <Separator />

      <section className="flex min-h-0 flex-1 flex-col">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex min-h-0 flex-1 flex-col"
        >
          <TabsList>
            <TabsTrigger value="all">All Events</TabsTrigger>
            <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <Card className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden">
            <CardContent className="min-h-0 flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="text-muted-foreground py-8 text-center">
                  Loading events...
                </div>
              ) : hasEvents ? (
                <div className="space-y-4">
                  {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <div className="flex min-h-48 flex-col items-center justify-center text-center">
                  <p className="font-medium">No events found</p>
                  <p className="text-muted-foreground mt-1 text-sm">
                    There are no {activeTab === "all" ? "" : `${activeTab} `}
                    events to display.
                  </p>
                </div>
              )}

              {isFetching && !isLoading && (
                <p className="text-muted-foreground py-2 text-center text-xs">
                  Updating events...
                </p>
              )}
            </CardContent>
          </Card>
        </Tabs>
      </section>
    </div>
  );
}

export default EventsPage;
