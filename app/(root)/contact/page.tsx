import { Metadata } from "next";

import { Icons } from "@/components/common/icons";
import PageContainer from "@/components/common/page-container";
import { pagesConfig } from "@/config/pages";

export const metadata: Metadata = {
  title: pagesConfig.contact.metadata.title,
  description: pagesConfig.contact.metadata.description,
};

export default function ContactPage() {
  return (
    <PageContainer
      title={pagesConfig.contact.title}
      description={pagesConfig.contact.description}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href={"mailto:" + process.env.NEXT_PUBLIC_EMAIL_ID}
          className="flex items-center gap-3 rounded-lg border border-border bg-background px-5 py-4 text-foreground transition-colors hover:bg-muted"
        >
          <Icons.gmail className="h-5 w-5 text-muted-foreground" />
          <span className="flex flex-col text-left">
            <span className="font-medium">Email me</span>
            <span className="text-sm text-muted-foreground">
              {process.env.NEXT_PUBLIC_EMAIL_ID}
            </span>
          </span>
        </a>
        <a
          href={"tel:" + process.env.NEXT_PUBLIC_PHONE_NO}
          className="flex items-center gap-3 rounded-lg border border-border bg-background px-5 py-4 text-foreground transition-colors hover:bg-muted"
        >
          <Icons.contact className="h-5 w-5 text-muted-foreground" />
          <span className="flex flex-col text-left">
            <span className="font-medium">Call me</span>
            <span className="text-sm text-muted-foreground">
              {process.env.NEXT_PUBLIC_PHONE_NO}
            </span>
          </span>
        </a>
      </div>
    </PageContainer>
  );
}
