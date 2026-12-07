import type { Metadata } from "next";
import Link from "next/link";
import { TopNav } from "@/components/top-nav";
import { DocsFrame } from "@/components/docs/docs-frame";
import {
  InstallationSection,
  IntroductionSection,
  QuickStartSection,
} from "@/components/docs/sections-start";
import { NamingSection, StylesSection, WidgetApiSection } from "@/components/docs/sections-reference";
import {
  AppBarsSection,
  ButtonsListsSection,
  CustomEffectsSection,
  TextFieldsSection,
} from "@/components/docs/sections-recipes";
import {
  AccessibilitySection,
  PerformanceSection,
  RtlSection,
  TestingSection,
  TroubleshootingSection,
} from "@/components/docs/sections-guides";
import { ATTRIBUTION, PUB_URL, REPO_URL } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: "Docs — Solar Iconkit for Flutter",
  description:
    "Complete documentation for solar_iconkit — installation, widget API reference, style guide, recipes, performance notes, accessibility, testing, and troubleshooting.",
};

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <DocsFrame>
        {/* Inline <code> outside code panels gets a quiet chip. */}
        <div className="flex flex-col gap-14 [&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.86em] [&_:not(pre)>code]:text-foreground">
          <IntroductionSection />
          <InstallationSection />
          <QuickStartSection />
          <WidgetApiSection />
          <StylesSection />
          <NamingSection />
          <ButtonsListsSection />
          <AppBarsSection />
          <TextFieldsSection />
          <CustomEffectsSection />
          <AccessibilitySection />
          <RtlSection />
          <PerformanceSection />
          <TestingSection />
          <TroubleshootingSection />

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-[13px] text-muted-foreground">
            <span>{ATTRIBUTION}</span>
            <span className="flex gap-4">
              <a href={PUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                pub.dev
              </a>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                GitHub
              </a>
              <Link href="/" className="hover:text-foreground">
                Browse icons
              </Link>
            </span>
          </footer>
        </div>
      </DocsFrame>
    </div>
  );
}
