import type { Metadata } from "next";
import { VolunteerPageClient } from "@/components/VolunteerPageClient";

export const metadata: Metadata = {
  title: "Volunteer Experience | Muhamad Bayu Khayatullah",
  description:
    "Volunteer, committee, mentor, and Growth Buddy roles across HIMSI UIN Jakarta, Pusat Karier UIN Jakarta, and English Club.",
};

export default function VolunteerPage() {
  return <VolunteerPageClient />;
}
