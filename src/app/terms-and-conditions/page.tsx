import type { Metadata } from "next";
import { TERMS_CONDITIONS } from "@/config/legal";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for Ortho Neuro Physiotherapy Clinic & Rehabilitation, Sitamarhi — website usage, medical disclaimer, appointments, and home visits.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsConditionsPage() {
  return <LegalPage doc={TERMS_CONDITIONS} />;
}
