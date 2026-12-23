import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import ComingSoon from "@/components/features/main/CompingSoon";
// import { Display } from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "For Organizations | The Preloved Professional",
};

export default function OrganizationsPage() {
  return (
    <div className="bg-plp-parchment text-plp-maroon">
      <Container as="div" className="py-6 md:py-8" contentClassName="max-w-6xl">
        <ComingSoon
          title="Coming Soon"
          subtitle="For Organizations"
          description={true}
        />
      </Container>
    </div>
  );
}
