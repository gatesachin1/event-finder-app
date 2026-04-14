const CATEGORY_COLORS = {
  Music:         '#EC4899',
  Sports:        '#3B82F6',
  Food:          '#F97316',
  Technology:    '#8B5CF6',
  Arts:          '#14B8A6',
  Entertainment: '#F59E0B',
  Education:     '#06B6D4',
  Fitness:       '#10B981',
  Travel:        '#6366F1',
  Photography:   '#84CC16',
}

export default function InterestSelector({ allInterests, selected, onChange }) {
  function toggle(interest) {
    if (selected.includes(interest)) {
      onChange(selected.filter((i) => i !== interest))
    } else {
      onChange([...selected, interest])
    }
  }

  return (
    <div>
      <span className="interest-label">Select your interests</span>
      <div className="chip-actions">
        <button
          className="chip-action-btn"
          onClick={() => onChange([...allInterests])}
          type="button"
        >
          Select All
        </button>
        <button
          className="chip-action-btn"
          onClick={() => onChange([])}
          type="button"
        >
          Clear All
        </button>
      </div>
      <div className="chips-wrap">
        {allInterests.map((interest) => {
          const isSelected = selected.includes(interest)
          const color = CATEGORY_COLORS[interest] || '#7C3AED'
          return (
            <button
              key={interest}
              className={`chip${isSelected ? ' selected' : ''}`}
              style={isSelected ? { backgroundColor: color, borderColor: color } : {}}
              onClick={() => toggle(interest)}
              type="button"
            >
              {interest}
            </button>
          )
        })}
      </div>
    </div>
  )
}
