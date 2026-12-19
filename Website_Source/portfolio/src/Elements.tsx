const paths = {
  up: "M5 19 19 5M7 5h12v12",
  down: "M12 3v17m-7-7 7 7 7-7",
  right: "M3 12h17m-7-7 7 7-7 7",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  menu: "M2 8h20M2 16h20",
  close: "m5 5 14 14M19 5 5 19",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M8 5h13M8 12h13M8 19h13M3 5h.75M3 12h.75M3 19h.75",
  copy: "M8 8h12v13H8zM16 5V3H4v13h1",
  check: "m4 12 5 5L20 6",
};

export default function Icon({
  name,
  className = "size-[18px]",
}: {
  name: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Title({ children, id }: { children: string; id: string }) {
  return (
    <h2 className="section-title" id={id}>
      {children}
      <span className="full-stop" aria-hidden="true" />
    </h2>
  );
}

export function DownloadCV({ className = "" }: { className?: string }) {
  return (
    <a
      href="./Anik_Shekhar_Mazumder_CV.pdf"
      download
      className={className}
      aria-label="Download CV (PDF)"
      title="CV · PDF"
    >
      Download CV <Icon name="download" className="size-[1.25em]" />
    </a>
  );
}
