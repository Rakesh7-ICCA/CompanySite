/**
 * Pure React word splitter for masked GSAP reveals without mutating DOM innerHTML.
 */
const SplitWords = ({ text, className = '', wordClassName = 'reveal-word', highlight = {} }) => {
  const words = text.split(' ')

  return (
    <>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,]/g, '')
        const extraClass = highlight[word] || highlight[clean] || ''
        return (
          <span
            key={idx}
            className={`inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] ${
              idx < words.length - 1 ? 'mr-[0.26em]' : ''
            } ${className}`}
          >
            <span className={`inline-block ${wordClassName} ${extraClass}`}>{word}</span>
          </span>
        )
      })}
    </>
  )
}

export default SplitWords
