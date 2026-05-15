import AboutSection from "@/component/AboutSection";
import EducationSection from "@/component/EducationSection";
import HeroSection from "@/component/HeroSection";
import ProjectsSection from "@/component/ProjectsSection";
import SkillsSection from "@/component/SkillSection";
import Image from "next/image";

export default function Home() {
  return (
    <div >
      <HeroSection></HeroSection>
      <AboutSection></AboutSection>
      <SkillsSection></SkillsSection>
      <EducationSection></EducationSection>
      <ProjectsSection></ProjectsSection>
      <h1>this is main page</h1>
    </div>
  );
}
