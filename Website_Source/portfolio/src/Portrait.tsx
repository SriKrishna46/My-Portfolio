export default function Portrait() {
  return (
    <div className="portrait">
      <img
        src="./portrait.webp"
        alt="Portrait of Anik Shekhar Mazumder"
        width="1536"
        height="1024"
        fetchPriority="high"
        className="size-full"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 960 640"
        className="absolute inset-0 size-full"
        fill="none"
      >
        <defs>
          <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".9" fill="#8595a9" />
          </pattern>
          <path id="registration" d="M-7 0H7M0-7V7" stroke="currentColor" strokeWidth="1.65" />
        </defs>
        <path
          fill="url(#dots)"
          opacity=".32"
          d="M256 48h176v192H256zm448 176h224v208H784v-96h-80z"
        />
        <g stroke="#94a1b2" strokeWidth=".9">
          <path d="M321 35v321M259 113h114M289 309h70M788 270v189M737 398h158" />
          <path
            strokeDasharray="5 5"
            d="M373 113h73m-88 196h98M321 356v61M788 270V125M183 113h76M895 398h65"
          />
          <path d="m315 315 12-12m455 14 12-12M760 311h100M285 288h9m-4.5-175v196m-5-191 10-10m-10 206 10-10" />
        </g>
        <g className="text-blue">
          <use href="#registration" x="321" y="113" />
          <use href="#registration" x="788" y="398" />
          <path d="M788 398h50m-50-50v50" stroke="currentColor" strokeWidth=".85" />
        </g>
        <g fill="#59697b" className="font-mono text-[12px] tracking-[.08em]">
          <text x="280" y="230" transform="rotate(-90 280 230)">
            6 000
          </text>
          <text x="799" y="387">
            +12.000
          </text>
        </g>
      </svg>
    </div>
  );
}
