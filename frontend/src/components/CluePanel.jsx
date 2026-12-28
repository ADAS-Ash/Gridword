import './CluePanel.css'

export function CluePanel({ wordsAcross, wordsDown, activeWord, onSelectClue }) {
  return (
    <div className="clue-panel">
      <div className="clue-section">
        <h2 className="clue-section__title">Across</h2>
        <ul className="clue-list">
          {wordsAcross.map(w => (
            <li key={`a-${w.number}`}>
              <button
                type="button"
                className={`clue-item ${activeWord?.number === w.number && activeWord?.direction === 'across' ? 'clue-item--active' : ''}`}
                onClick={() => onSelectClue(w)}
              >
                <span className="clue-item__number">{w.number}</span>
                <span className="clue-item__text">{w.clue}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="clue-section">
        <h2 className="clue-section__title">Down</h2>
        <ul className="clue-list">
          {wordsDown.map(w => (
            <li key={`d-${w.number}`}>
              <button
                type="button"
                className={`clue-item ${activeWord?.number === w.number && activeWord?.direction === 'down' ? 'clue-item--active' : ''}`}
                onClick={() => onSelectClue(w)}
              >
                <span className="clue-item__number">{w.number}</span>
                <span className="clue-item__text">{w.clue}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
