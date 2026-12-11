export function Legal({ title, intro, sections }: { title: string; intro: string; sections: { title: string; text: string }[] }) {
  return (
    <article className="contenedor grid gap-x-12 gap-y-14 pt-36 pb-28 lg:grid-cols-12 lg:pt-48 lg:pb-40">
      <header className="lg:col-span-5">
        <h1 className="titular-lg lg:sticky lg:top-32">{title}</h1>
      </header>
      <div className="max-w-2xl lg:col-span-7">
        <p className="text-xl leading-relaxed">{intro}</p>
        {sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-2xl">{section.title}</h2>
            <p className="mt-3">{section.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
