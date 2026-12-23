import type { Metadata } from "next";
import { NotFoundContent } from "@/components/pages/NotFoundContent";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | EESA",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundContent />;
}
