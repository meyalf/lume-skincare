const items = [
  'Less noise.',
  '—',
  'More glow.',
  '—',
  'Science-backed.',
  '—',
  'Kulit sehat dimulai dari sini.',
  '—',
]

export default function Ticker() {
  return (
    <div className="bg-slate-blue py-4 overflow-hidden">
      <div className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`font-display italic text-sm md:text-base px-6 whitespace-nowrap ${item === '—' ? 'text-white/30' : 'text-white'}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
