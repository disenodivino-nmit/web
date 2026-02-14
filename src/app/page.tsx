import Experience from "@/components/Experience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diseño Divino — The UI/UX Club",
  description:
    "Diseño Divino is a university UI/UX club dedicated to mastering design through workshops, design sprints, and hands-on projects.",
};

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <Experience />
    </main>
  );
}
