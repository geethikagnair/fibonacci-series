import { useState } from 'react'
import './App.css'
import FibonacciCard from './components/FibonacciCard'
import FibonacciVisual from './components/FibonacciVisual'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [fibSequence, setFibSequence] = useState([])
  const [error, setError] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const generateFibonacci = (n) => {
    if (n <= 0) return []
    if (n === 1) return [0]
    if (n === 2) return [0, 1]

    const sequence = [0, 1]
    for (let i = 2; i < n; i++) {
      sequence.push(sequence[i - 1] + sequence[i - 2])
    }
    return sequence
  }

  const handleGenerate = () => {
    const num = parseInt(inputValue)

    if (!inputValue) {
      setError('Please enter a number')
      return
    }

    if (isNaN(num) || num < 1) {
      setError('Please enter a valid positive number')
      return
    }

    if (num > 50) {
      setError('Please enter a number less than or equal to 50')
      return
    }

    setError('')
    setIsGenerating(true)
    setFibSequence([])

    setTimeout(() => {
      const sequence = generateFibonacci(num)
      setFibSequence(sequence)
      setIsGenerating(false)
    }, 300)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGenerate()
    }
  }

  const handleReset = () => {
    setInputValue('')
    setFibSequence([])
    setError('')
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Fibonacci Sequence</h1>
          <p className="subtitle">Discover the beauty of mathematical harmony</p>
        </header>

        <div className="input-section">
          <div className="input-wrapper">
            <input
              type="number"
              className={`input-field ${error ? 'input-error' : ''}`}
              placeholder="Enter a number (1-50)"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              min="1"
              max="50"
            />
            <button
              className="generate-btn"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating...' : 'Generate'}
            </button>
            {fibSequence.length > 0 && (
              <button
                className="reset-btn"
                onClick={handleReset}
              >
                Reset
              </button>
            )}
          </div>
          {error && <p className="error-message">{error}</p>}
        </div>

        {fibSequence.length > 0 && (
          <>
            <div className="info-section">
              <div className="info-card">
                <span className="info-label">Terms</span>
                <span className="info-value">{fibSequence.length}</span>
              </div>
              <div className="info-card">
                <span className="info-label">Last Number</span>
                <span className="info-value">{fibSequence[fibSequence.length - 1]}</span>
              </div>
              <div className="info-card">
                <span className="info-label">Sum</span>
                <span className="info-value">
                  {fibSequence.reduce((a, b) => a + b, 0)}
                </span>
              </div>
            </div>

            <FibonacciVisual sequence={fibSequence} />

            <div className="sequence-section">
              <h2 className="section-title">Sequence</h2>
              <div className="sequence-grid">
                {fibSequence.map((num, index) => (
                  <FibonacciCard
                    key={index}
                    number={num}
                    index={index}
                    total={fibSequence.length}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {fibSequence.length === 0 && !error && (
          <div className="empty-state">
            <svg className="empty-icon" viewBox="0 0 100 100" fill="none">
              <circle cx="30" cy="50" r="8" fill="currentColor" opacity="0.3" />
              <circle cx="50" cy="50" r="13" fill="currentColor" opacity="0.5" />
              <circle cx="76" cy="50" r="21" fill="currentColor" opacity="0.7" />
            </svg>
            <p>Enter a number to generate the Fibonacci sequence</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
