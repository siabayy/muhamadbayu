import type { Metadata } from "next";
import { WorkPageClient } from "@/components/WorkPageClient";

export const metadata: Metadata = {
  title: "Work Experience | Muhamad Bayu Khayatullah",
  description:
    "Staff Data Specialist work experience and project documentation at Career Center UIN Jakarta.",
};

export default function WorkPage() {
  return <WorkPageClient />;
}
