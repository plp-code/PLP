import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
// import Banner from "@/components/ui/Banner";
// import { OneOnOneList } from "@/components/features/individuals/OneOnOneList";
import ComingSoon from "@/components/features/main/CompingSoon";

export const metadata: Metadata = {
  title: "For Individuals | The Preloved Professional",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-plp-parchment selection:bg-plp-lime selection:text-plp-maroon">
      {/* <div className="relative -mt-[calc(var(--header-offset)_-_var(--header-h))]">
        <Banner
          titleAs="h1"
          title="For Individuals"
          description="A limited number of personal wardrobe projects each season, sourced and built around you."
          contentClassName="py-14 md:py-20"
        />
      </div> */}

      {/* <Container
        as="div"
        className="flex-1 pb-16 pt-10 md:pb-24 md:pt-14"
        contentClassName="flex w-full max-w-6xl flex-col"
      >
        <OneOnOneList services={[]} />
      </Container> */}
      <Container as="div" className="py-6 md:py-8" contentClassName="max-w-6xl">
        <ComingSoon
          title="Coming Soon"
          subtitle="For Individuals"
          description={false}
        />
      </Container>
    </div>
  );
}
