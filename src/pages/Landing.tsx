import Hero from '../sections/Hero'
import Problem from '../sections/Problem'
import Speak from '../sections/Speak'
import TicketSection from '../sections/TicketSection'
import OfficerAction from '../sections/OfficerAction'
import RepairedStreet from '../sections/RepairedStreet'
import Counters from '../sections/Counters'
import FinalCTA from '../sections/FinalCTA'
import VisibleScene3D from '../components/VisibleScene3D'
import type { SceneVariant } from '../components/Scene3D'

export default function Landing() {
  const scene = (variant: SceneVariant) => <VisibleScene3D variant={variant} />
  return (
    <>
      <Hero scene={scene} />
      <Problem />
      <Speak />
      <TicketSection />
      <OfficerAction />
      <RepairedStreet />
      <Counters />
      <FinalCTA />
    </>
  )
}
