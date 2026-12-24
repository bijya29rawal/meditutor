import { useState } from 'react'
import { ArrowRight, Magnifier, StarSparkle } from './Icons.jsx'

const POPULAR = ['Calculus', 'Biology', 'Psychology']

export default function HeroIntro() {
  const [query, setQuery] = useState('')

  const submitSearch = (event) => {
    event.preventDefault()
    // Design-only page: keep the query in the field, ready for a results page.
  }

  return (
    <div className="intro">
      <span className="club-badge">
        <StarSparkle size={12} fill="#D4FF3F" />
        THE STUDENT NOTES CLUB
      </span>

      <h1 className="headline">
        <span className="headline-white">Less scrolling.</span>
        <span className="headline-lime">More studying.</span>
      </h1>

      <p className="intro-copy">
        Find clear lecture notes, revision guides, and quick study sheets for
        your college and university courses.
      </p>

      <form className="search-bar" onSubmit={submitSearch} role="search">
        <span className="search-symbol">
          <Magnifier size={22} color="#B69AFF" />
        </span>
        <input
          type="text"
          className="search-input"
          placeholder="Search a subject, topic, or course"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search a subject, topic, or course"
        />
        <button type="submit" className="find-button">Find notes <ArrowRight size={15} color="#100E17" /></button>
      </form>

      <div className="popular-row">
        <span className="popular-label">POPULAR</span>
        {POPULAR.map((subject) => (
          <button
            key={subject}
            type="button"
            className="chip"
            onClick={() => setQuery(subject)}
          >
            {subject}
          </button>
        ))}
      </div>
    </div>
  )
}
