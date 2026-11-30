import Hero from '../sections/Hero'
import Problem from '../sections/Problem'
import Speak from '../sections/Speak'
import TicketSection from '../sections/TicketSection'
import OfficerAction from '../sections/OfficerAction'
import RepairedStreet from '../sections/RepairedStreet'
import Counters from '../sections/Counters'
import FinalCTA from '../sections/FinalCTA'
import { useSmoothScroll } from '../lib/motion'

export default function Landing() {
  useSmoothScroll()
  return (
    <>
      <Hero />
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
