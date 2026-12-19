import { useEffect, useRef, useState } from "react";
import Icon, { Title } from "./Elements";
import { kinds, projects, slug, type Kind, type Project } from "./data";
import pages from "./pages.json";

const pageCount = pages as Record<string, number>;
const order: Kind[] = ["SC", "BR", "QS", "SI"];

function CaseStudy({
  list,
  index,
  onDismiss,
  onNext,
}: {
  list: Project[];
  index: number;
  onDismiss: () => void;
  onNext: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const project = list[index];
  const next = list[(index + 1) % list.length];
  const kind = kinds[project.kind];
  const id = slug(project);

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  useEffect(() => {
    dialog.current?.scrollTo(0, 0);
    close.current?.focus({ preventScroll: true });
  }, [index]);

  return (
    <dialog
      ref={dialog}
      className="case-dialog"
      aria-labelledby="case-title"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-5 py-2 sm:px-9">
        <span className="annotation text-blue">
          {kind.short} / Project {project.num}
        </span>
        <button
          type="button"
          ref={close}
          aria-label="Close case study"
          onClick={onDismiss}
          className="grid size-11 place-items-center hover:text-blue"
        >
          <Icon name="close" className="size-6" />
        </button>
      </div>
      <article>
        <img
          src={`./thumbs/${id}.webp`}
          alt={`First page of the work sample for ${kind.name}, Project ${project.num}`}
          className="aspect-[2.65] w-full bg-paper object-cover object-top"
        />
        <div className="px-6 py-7 sm:px-12 sm:py-10">
          <div className="annotation text-muted">
            {kind.name} &nbsp;/&nbsp; {kind.tools}
          </div>
          <h2
            id="case-title"
            className="mt-3 text-[clamp(2rem,4vw,2.8rem)] leading-[1.08] font-semibold tracking-[-.055em]"
          >
            Project {project.num}
          </h2>
          <p className="mt-2 text-lg font-medium text-muted">{project.title}</p>
          <h3 className="mt-7 text-xl leading-snug font-medium tracking-tight">{project.question}</h3>
          <p className="body-copy mt-3">{project.brief}</p>
          <ol className="mt-8 border-t border-line">
            {project.steps.map(([title, text], i) => (
              <li key={title} className="flex gap-5 border-b border-line py-5">
                <span className="annotation mt-1 text-blue">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="body-copy mt-1">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="my-7 border-l-2 border-blue bg-paper p-5">
            <h3 className="annotation text-blue">Key observation</h3>
            <p className="mt-2 leading-relaxed">{project.takeaway}</p>
          </aside>
          <a
            href={`./samples/${id}.pdf`}
            target="_blank"
            rel="noreferrer"
            className="btn group mb-8 w-full bg-blue text-white hover:bg-[#174ec9] sm:w-auto"
          >
            Open the work sample (PDF, {pageCount[id]} {pageCount[id] === 1 ? "page" : "pages"})
            <Icon
              name="up"
              className="size-[1.15em] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <button
            type="button"
            onClick={onNext}
            className="group flex w-full items-center justify-between gap-4 border-t border-line py-4 text-left font-medium hover:text-blue"
          >
            <span>
              <span className="annotation mb-2 block text-muted">Next project</span>
              {kinds[next.kind].short}: Project {next.num}
            </span>
            <Icon
              name="right"
              className="size-6 shrink-0 transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </article>
    </dialog>
  );
}

export default function Projects() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [kind, setKind] = useState<Kind>("SC");
  const [selected, setSelected] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = projects.filter((p) => p.kind === kind);

  function dismiss() {
    setSelected(null);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }

  return (
    <section id="work" aria-labelledby="work-title" className="wrap project-section">
      <div className="work-heading flex items-center justify-between gap-2">
        <Title id="work-title">Selected Projects</Title>
        <div className="view-switch flex items-center" role="group" aria-label="Project layout">
          {(["grid", "list"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-label={`${mode === "grid" ? "Grid" : "List"} view`}
              aria-pressed={mode === view}
              onClick={() => setView(mode)}
            >
              <Icon name={mode} className="size-[19px]" />
              <span className="hidden capitalize sm:inline">{mode}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="kind-tabs" role="group" aria-label="Project type">
        {order.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === kind}
            onClick={() => {
              setKind(k);
              setSelected(null);
            }}
          >
            {kinds[k].name}
            <span className="count">{projects.filter((p) => p.kind === k).length}</span>
          </button>
        ))}
      </div>
      <p className="kind-intro body-copy">{kinds[kind].intro}</p>
      <div className={`work-${view}`}>
        {list.map((project, i) => (
          <article key={slug(project)} className="project group relative">
            <div className="project-image overflow-hidden rounded-[4px] border border-line bg-paper">
              <img
                src={`./thumbs/${slug(project)}.webp`}
                alt=""
                width="1200"
                height="811"
                loading="lazy"
                className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
              />
            </div>
            <div className="project-copy">
              <p className="project-label annotation">
                <span className="text-blue">{String(project.num).padStart(2, "0")}</span>
                <span className="mx-3 text-[#a2abb6]">/</span>
                {kinds[project.kind].short}
              </p>
              <h3>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  className="text-left transition-colors after:absolute after:inset-0 group-hover:text-blue"
                  onClick={(event) => {
                    trigger.current = event.currentTarget;
                    setSelected(i);
                  }}
                >
                  Project {project.num}
                </button>
                <span className="project-sub">{project.title}</span>
              </h3>
            </div>
            <Icon
              name="up"
              className="project-arrow size-6 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue"
            />
          </article>
        ))}
      </div>
      {selected !== null && (
        <CaseStudy
          list={list}
          index={selected}
          onDismiss={dismiss}
          onNext={() => setSelected((selected + 1) % list.length)}
        />
      )}
    </section>
  );
}
