import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Activity } from "../data/portfolio";

export default function ActivityCard({ activity }: { activity: Activity }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout
      className={`activity-card ${expanded ? "expanded" : ""}`}
    >
      <button
        className="activity-trigger"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <div className="activity-title-row">
          <h3>{activity.title}</h3>
          {activity.aiGenerated && (
            <span className="ai-generated-badge">AI-GENERATED</span>
          )}
          <span className="plus">{expanded ? "−" : "+"}</span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="activity-details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            {(activity.pdf || activity.docx) && (
              <div className="activity-resources">
                {activity.pdf && (
                  <a
                    href={`${import.meta.env.BASE_URL}documents/activities/${encodeURIComponent(activity.pdf)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-button"
                  >
                    VER PDF ↗
                  </a>
                )}

                {activity.docx && (
                  <a
                    href={`${import.meta.env.BASE_URL}documents/activities/${encodeURIComponent(activity.docx)}`}
                    download
                    className="resource-button"
                  >
                    DESCARGAR DOCX ↓
                  </a>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
