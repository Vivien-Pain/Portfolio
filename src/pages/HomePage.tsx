import { ContactSection } from '@/components/sections/ContactSection'
import { Hero } from '@/components/sections/Hero'
import { Navbar } from '@/components/layout/Navbar'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { TimelineSection } from '@/components/sections/TimelineSection'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <SkillsSection />
        <TimelineSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
