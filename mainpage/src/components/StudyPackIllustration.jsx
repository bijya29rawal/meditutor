import { ArrowNE, Bolt, Check, StarSparkle } from './Icons.jsx'

const RULED_LINES = [71, 99, 127, 155, 183, 211]

export default function StudyPackIllustration() {
  return (
    <div className="illustration" role="img" aria-label="Study pack preview: The exam edit">
      <div className="illustration-spotlight" />
      <div className="illustration-grid" />
      <span className="illustration-frame" />

      {/* Back violet notebook card */}
      <div className="back-card">
        {RULED_LINES.map((top) => (
          <span key={top} className="ruled-line" style={{ top: `${top}px` }} />
        ))}
        <span className="back-card-label">MediTutor / 01</span>
        <span className="back-card-frame" />
      </div>

      {/* Front pop-up window: The exam edit. */}
      <div className="popup-card">
        <div className="popup-titlebar">
          <span className="window-dot dot-first" />
          <span className="window-dot dot-rest" />
          <span className="window-dot dot-rest" />
          <span className="popup-title">MediTutor / STUDY PACK</span>
        </div>
        <span className="popup-kicker">01 / THE QUICK STUDY SERIES</span>
        <span className="popup-headline">The exam edit.</span>
        <span className="popup-subline">Lecture notes + revision sheets</span>
        <span className="popup-memo-divider" />
        <span className="popup-open-notes">OPEN NOTES <ArrowNE size={10} color="#231536" strokeWidth={1.4} /></span>
        <span className="popup-pages">01&#8211;03</span>
        <span className="popup-frame" />
      </div>

      {/* Stickers */}
      <div className="sticker-saved">
        <Check size={10} color="#100E17" />
        <span>SAVED!</span>
      </div>
      <div className="sticker-finals">
        <span className="sticker-finals-kicker">
          <Bolt size={13} color="#100E17" />
          FINALS MODE
        </span>
        <span className="sticker-finals-headline">Study smarter.</span>
      </div>

      {/* Sparkles */}
      <span className="spark spark-lime">
        <StarSparkle size={38} fill="#D4FF3F" />
      </span>
      <span className="spark spark-pink">
        <StarSparkle size={28} fill="#FF91CB" />
      </span>
      <span className="spark spark-outline">
        <StarSparkle size={24} fill="none" stroke="#B69AFF" strokeWidth={1.7} />
      </span>

      {/* Captions */}
      <span className="fig-caption">FIG. 01 / THE STUDY PACK</span>
      <span className="fig-brand">
        <StarSparkle size={10} fill="#D6BFED" />
        MediTutor
      </span>
    </div>
  )
}
