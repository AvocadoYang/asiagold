const words = ['PURE GOLD 9999', '亞洲珠寶銀樓', 'FINE JEWELRY', '黃金・鑽石・珠寶', 'TRUSTED CRAFT', '金飾回收']

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k}>
            {row.map((w, i) => (
              <span key={i}>
                {w}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
