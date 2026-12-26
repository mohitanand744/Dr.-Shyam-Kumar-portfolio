import type { Metadata } from "next";
import { PRIVACY_POLICY } from "@/config/legal";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Ortho Neuro Physiotherapy Clinic & Rehabilitation, Sitamarhi — how we handle appointment requests, analytics, and patient contact details.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={PRIVACY_POLICY} />;
}
