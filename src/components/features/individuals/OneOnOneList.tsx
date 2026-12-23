import type { OneOnOneService } from "@/types";
import ComingSoon from "@/components/features/main/CompingSoon";

export function OneOnOneList({}: { services: OneOnOneService[] }) {
  return (
    <section aria-labelledby="one-on-one">
      <ComingSoon title="Coming Soon" description={false} />
      {/* {services.length === 0 ? (
        <EmptyState
          align="center"
          icon={<CalendarIcon className="h-5 w-5" />}
          message="Nothing on the calendar just yet."
          description="Good things are in the works. Check back soon!"
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )} */}

      {/* need to build a form to capture whatever data */}
    </section>
  );
}
