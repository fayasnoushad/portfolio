import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import Timeline from "@/components/education/timeline";
import { educations } from "@/config/education";
import { pagesConfig } from "@/config/pages";

export const metadata: Metadata = {
  title: `${pagesConfig.education.metadata.title}`,
  description: `${pagesConfig.education.metadata.description} Explore my academic journey, certifications, and learning milestones.`,
  keywords: [
    "education timeline",
    "academic background",
    "software developer education",
    "developer portfolio",
    "certifications",
  ],
};

export default function EducationPage() {
  return (
    <PageContainer
      title={pagesConfig.education.title}
      description={pagesConfig.education.description}
    >
      <Timeline educations={educations} />
    </PageContainer>
  );
}
