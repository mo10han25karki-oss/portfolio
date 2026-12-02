import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Education } from "@/components/sections/education"
import { Hero } from "@/components/sections/hero"
import { Journey } from "@/components/sections/journey"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { profile } from "@/data/profile"

export default function HomePage() {
  return (
    <>
      <title>{`${profile.name} · ${profile.role}`}</title>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Journey />
      <Contact />
    </>
  )
}
