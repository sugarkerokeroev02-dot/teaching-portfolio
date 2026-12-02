type Props = {
  title: string;
  intro?: string;
};

export default function SectionHeading({ title, intro }: Props) {
  return (
    <div className="section-heading reveal">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}
