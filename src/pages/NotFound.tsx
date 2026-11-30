import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHeader } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Yeh page nahi mila." description="That route isn't part of the workspace. Your complaint can still be heard." />
      <div className="ui-panel mx-auto max-w-lg p-8 text-center">
        <p className="ui-num text-[64px] font-bold leading-none tracking-[-.06em] text-orange/20">404</p>
        <p className="mt-4 text-[13px] text-muted">Head back to the overview or file a new complaint.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link to="/overview" className="ui-btn-primary">Go to overview <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/report" className="ui-btn-secondary">New complaint</Link>
        </div>
      </div>
    </>
  )
}
