import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import {
  FocusStrip, AboutSnippet, ProgramsGrid, Methodology, Formats,
  WhyChoose, Instructors, Assessment, ContactSection, CtaBand,
} from "@/components/sections/HomeSections";

export const metadata: Metadata = {
  title: { absolute: "Skillnest – Campus Employability & Placement Training for Colleges" },
  description:
    "Skillnest partners with colleges to deliver customized aptitude, technical and soft-skills training, with assessments and performance reports for management and placement cells.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FocusStrip />
      <AboutSnippet />
      <ProgramsGrid />
      <Methodology />
      <Formats />
      <WhyChoose />
      <Instructors />
      <Assessment />
      <ContactSection />
      <CtaBand />
    </>
  );
}
