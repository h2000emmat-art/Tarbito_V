import Reveal from "./Reveal.jsx";

export default function PageHeader({ label, title, description, children }) {
  return (
    <section className="bg-navy pb-20 pt-32 md:pb-24 md:pt-36">
      <div className="shell">
        <Reveal>
          <p className="label">{label}</p>
          <h1 className="display-1 mt-3 max-w-3xl text-white">{title}</h1>
          {description ? (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
              {description}
            </p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
