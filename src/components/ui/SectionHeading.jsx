import Reveal from "./Reveal.jsx";

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
  className = "",
  as: Heading = "h2",
}) {
  const centered = align === "center";

  return (
    <Reveal
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"} ${className}`}
    >
      {label ? <p className="label">{label}</p> : null}
      <Heading className={`display-2 mt-3 text-navy ${centered ? "" : "text-balance"}`}>
        {title}
      </Heading>
      {description ? (
        <p className={`lede mt-4 ${centered ? "mx-auto max-w-xl" : ""}`}>{description}</p>
      ) : null}
    </Reveal>
  );
}
