import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Reusable chip selector component
function ChipGroup({ options, selected, onSelect, multi = false }) {
  const isSelected = (val) =>
    multi ? selected.includes(val) : selected === val

  const handleClick = (val) => {
    if (multi) {
      onSelect(
        isSelected(val)
          ? selected.filter((v) => v !== val)
          : [...selected, val]
      )
    } else {
      onSelect(val === selected ? '' : val)
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => handleClick(opt)}
          className={`chip-btn ${isSelected(opt) ? 'selected' : ''}`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

// Radio option with title + subtitle
function RadioOption({ value, label, subtitle, selected, onSelect }) {
  const isSelected = selected === value
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={`radio-option text-left w-full ${isSelected ? 'selected' : ''}`}
    >
      <div
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all
          ${isSelected ? 'border-blue-500' : 'border-gray-500'}`}
      >
        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-white">{label}</span>
        {subtitle && <span className="text-xs text-gray-400">{subtitle}</span>}
      </div>
    </button>
  )
}

// Section heading component
function Section({ title, children }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      {children}
    </div>
  )
}

export default function PlayerProfile() {
  const navigate = useNavigate()

  const [playingDuration, setPlayingDuration] = useState('6 months – 1 year')
  const [playFrequency, setPlayFrequency] = useState('2–3 times a week')
  const [level, setLevel] = useState('Intermediate')
  const [racketExperience, setRacketExperience] = useState(['Badminton'])
  const [tournaments, setTournaments] = useState('Yes, regularly')
  const [playingSide, setPlayingSide] = useState('Right Side')
  const [timesPerWeek, setTimesPerWeek] = useState('3')
  const [mindset, setMindset] = useState(['Progress-focused'])
  const [glassWall, setGlassWall] = useState('Yes, comfortable')
  const [physicalCondition, setPhysicalCondition] = useState('Good — I\'m active regularly')
  const [preferredMatch, setPreferredMatch] = useState('Casual – just for fun')
  const [availability, setAvailability] = useState(['Weekends'])
  const [loading, setLoading] = useState(false)

  const levels = [
    { value: 'Beginner', label: 'Beginner', subtitle: 'Still learning the rules' },
    { value: 'Intermediate', label: 'Intermediate', subtitle: 'Comfortable in regular rallies' },
    { value: 'Advanced', label: 'Advanced', subtitle: 'Strong tactical understanding' },
    { value: 'Competitive', label: 'Competitive', subtitle: 'Plays in tournaments' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/dashboard')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#0d1b2e] flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-md">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Tell us about your game</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-7">

          {/* How long have you been playing? */}
          <Section title="How long have you been playing Padel?">
            <ChipGroup
              options={['Never played', 'Less than 6 months', '6 months – 1 year', '1 – 3 years', '3+ years']}
              selected={playingDuration}
              onSelect={setPlayingDuration}
            />
          </Section>

          {/* How often do you play? */}
          <Section title="How often do you play?">
            <ChipGroup
              options={['Once a month', 'Once a week', '2–3 times a week', '4+ times a week']}
              selected={playFrequency}
              onSelect={setPlayFrequency}
            />
          </Section>

          {/* Your level */}
          <Section title="Your level">
            <div className="flex flex-col gap-2">
              {levels.map((l) => (
                <RadioOption
                  key={l.value}
                  value={l.value}
                  label={l.label}
                  subtitle={l.subtitle}
                  selected={level}
                  onSelect={setLevel}
                />
              ))}
            </div>
          </Section>

          {/* Previous racket sports experience */}
          <Section title="Previous racket sports experience">
            <ChipGroup
              options={['Tennis', 'Squash', 'Badminton', 'Table tennis', 'None']}
              selected={racketExperience}
              onSelect={setRacketExperience}
              multi
            />
          </Section>

          {/* Have you played in tournaments? */}
          <Section title="Have you played in tournaments?">
            <ChipGroup
              options={['No', 'Occasionally', 'Yes, regularly']}
              selected={tournaments}
              onSelect={setTournaments}
            />
          </Section>

          {/* Playing Preferences */}
          <Section title="Playing Preferences">
            <ChipGroup
              options={['Right Side', 'Left Side']}
              selected={playingSide}
              onSelect={setPlayingSide}
            />
          </Section>

          {/* Playing frequency (times per week) */}
          <Section title="Playing frequency (times per week)">
            <ChipGroup
              options={['1', '2', '3', '4', '5', '6', '7']}
              selected={timesPerWeek}
              onSelect={setTimesPerWeek}
            />
          </Section>

          {/* Player mindset */}
          <Section title="Player mindset">
            <ChipGroup
              options={['Fun/leisure', 'Social', 'Progress-focused', 'Competitive', 'tournament player']}
              selected={mindset}
              onSelect={setMindset}
              multi
            />
          </Section>

          {/* Glass wall comfort */}
          <Section title="Glass wall comfort">
            <ChipGroup
              options={['Not comfortable at all', 'A little', 'Yes, comfortable', 'Very comfortable']}
              selected={glassWall}
              onSelect={setGlassWall}
            />
          </Section>

          {/* Rate your physical condition */}
          <Section title="Rate your physical condition">
            <ChipGroup
              options={['Beginner fitness', 'Decent — I keep up', "Good — I'm active regularly", 'Excellent — high athletic level']}
              selected={physicalCondition}
              onSelect={setPhysicalCondition}
            />
          </Section>

          {/* Preferred match */}
          <Section title="Preferred match">
            <ChipGroup
              options={['Balanced – fair match', 'Casual – just for fun', 'Challenge – I want to be pushed']}
              selected={preferredMatch}
              onSelect={setPreferredMatch}
            />
          </Section>

          {/* Typical availability */}
          <Section title="Typical availability">
            <ChipGroup
              options={['Weekday Evenings', 'Weekends', 'Mornings']}
              selected={availability}
              onSelect={setAvailability}
              multi
            />
          </Section>

          {/* Submit */}
          <button
            id="player-profile-submit-btn"
            type="submit"
            disabled={loading}
            className="btn-primary py-4 text-base mt-2 sticky bottom-4"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Saving...
              </span>
            ) : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  )
}
