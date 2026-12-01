type Props = { index: string; eyebrow: string; title: string; intro?: string }

export default function SectionHeading({ index, eyebrow, title, intro }: Props) {
  return (
    <div className="section-heading reveal">
      <div className="section-kicker"><span>{index}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  )
}