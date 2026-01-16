function FibonacciVisual({ sequence }) {
  const maxDisplay = 12
  const displaySequence = sequence.slice(0, maxDisplay)

  const normalizedSizes = displaySequence.map((num, idx) => {
    if (idx === 0) return 10
    if (idx === 1) return 10
    const maxInDisplay = Math.max(...displaySequence)
    return 10 + (num / maxInDisplay) * 90
  })

  return (
    <div className="visual-section">
      <h2 className="section-title">Visual Representation</h2>
      <div className="visual-container">
        <div className="circles-wrapper">
          {displaySequence.map((num, index) => (
            <div
              key={index}
              className="fib-circle"
              style={{
                width: `${normalizedSizes[index]}px`,
                height: `${normalizedSizes[index]}px`,
                animationDelay: `${index * 0.1}s`
              }}
            >
              <span className="circle-label">{num}</span>
            </div>
          ))}
        </div>
        {sequence.length > maxDisplay && (
          <p className="visual-note">Showing first {maxDisplay} terms</p>
        )}
      </div>
      <div className="golden-ratio">
        <p className="ratio-text">
          The Golden Ratio (φ) ≈ 1.618034 appears as the ratio between consecutive Fibonacci numbers
        </p>
      </div>
    </div>
  )
}

export default FibonacciVisual
