function FibonacciCard({ number, index, total }) {
  const getCardSize = () => {
    const baseSize = 80
    const maxSize = 150
    const ratio = Math.min(number / Math.max(...Array(total).keys()), 1)
    return baseSize + (maxSize - baseSize) * Math.sqrt(ratio)
  }

  const size = number > 10 ? getCardSize() : 80

  return (
    <div
      className="fib-card"
      style={{
        animationDelay: `${index * 0.05}s`,
        minHeight: `${size}px`
      }}
    >
      <div className="card-index">F({index})</div>
      <div className="card-number">{number}</div>
      {index > 1 && (
        <div className="card-formula">
          F({index - 2}) + F({index - 1})
        </div>
      )}
    </div>
  )
}

export default FibonacciCard