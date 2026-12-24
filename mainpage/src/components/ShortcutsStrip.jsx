import { Fragment } from 'react'
import { StarSparkle } from './Icons.jsx'

const SHORTCUTS = ['LECTURE NOTES', 'REVISION GUIDES', 'QUICK STUDY SHEETS', 'EXAM PREPARATION']

export default function ShortcutsStrip() {
  return (
    <div className="shortcuts">
      <div className="shortcuts-inner">
        {SHORTCUTS.map((label, index) => (
          <Fragment key={label}>
            {index > 0 && (
              <span className="shortcuts-star">
                <StarSparkle size={13} fill="#100E17" />
              </span>
            )}
            <span className="shortcuts-item">{label}</span>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
