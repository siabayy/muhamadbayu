import type { Metadata } from "next";
import { OrganizationalPageClient } from "@/components/OrganizationalPageClient";

export const metadata: Metadata = {
  title: "Organizational Experience | Muhamad Bayu Khayatullah",
  description:
    "Full showcase of organizational roles at HIMSI UIN Jakarta and English Club.",
};

export default function OrganizationalPage() {
  return <OrganizationalPageClient />;
}
