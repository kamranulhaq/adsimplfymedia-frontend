import type { Metadata } from "next";
import NotFoundSections from "@/components/sections/NotFoundSections";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundSections />;
}
