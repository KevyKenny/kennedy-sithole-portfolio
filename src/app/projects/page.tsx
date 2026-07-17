import type { Metadata } from "next";

import { ProjectsGallery } from "@/components/projects-gallery";
import { PageHeader, SiteContainer } from "@/components/site-container";
import { person } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: `Projects designed and developed by ${person.name}`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Selected work"
        description="Web and mobile applications I've designed, built, and shipped to production."
      />

      <SiteContainer className="pb-24">
        <ProjectsGallery />
      </SiteContainer>
    </>
  );
}
