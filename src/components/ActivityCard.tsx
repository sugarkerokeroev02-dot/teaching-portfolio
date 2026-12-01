import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Activity } from '../data/portfolio'

export default function ActivityCard({ activity }: { activity: Activity }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <motion.article layout className={`activity-card ${expanded ? 'expanded' : ''}`}>
      <button className="activity-trigger" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        <div className="activity-topline"><span>ACTIVITY {activity.number}</span><span className="activity-skill">{activity.skill}</span></div>
        <div className="activity-title-row"><h3>{activity.title}</h3><span className="plus">{expanded ? '−' : '+'}</span></div>
        <p>{activity.description}</p>
        <div className="activity-meta"><span>{activity.level}</span><span>{activity.age}</span><span>{activity.duration}</span></div>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div className="activity-details" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
            <div className="detail-grid">
              <div><h4>LEARNING OBJECTIVE</h4><p>{activity.objective}</p></div>
              <div><h4>MATERIALS</h4><ul>{activity.materials.map((m) => <li key={m}>{m}</li>)}</ul></div>
            </div>
            <h4>PROCEDURE</h4>
            <ol>{activity.procedure.map((step) => <li key={step}>{step}</li>)}</ol>
            <p className="sample-note">Draft activity structure — adapt it to your classroom context and attach the actual teaching materials.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}