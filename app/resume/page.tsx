import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download Chidiogo Mbama's CV",
};

export default function ResumePage() {
  redirect("/cv/CV  for Chidiogo Mbama.pdf");
}
