export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4563FF] via-[#6D5CFF] to-[#22D3EE] p-[1px] shadow-[0_0_24px_rgba(69,99,255,0.45)]">
        <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#080B16]">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path
              d="M14 3.5L24.5 22.5H19.4L14 12.6L8.6 22.5H3.5L14 3.5Z"
              fill="url(#aventiq-grad)"
            />
            <circle cx="14" cy="20.5" r="2.2" fill="#22D3EE" />
            <defs>
              <linearGradient
                id="aventiq-grad"
                x1="3.5"
                y1="3.5"
                x2="24.5"
                y2="22.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#22D3EE" />
                <stop offset="0.52" stopColor="#4563FF" />
                <stop offset="1" stopColor="#A855F7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Aventiq<span className="text-[#22D3EE]">.</span>
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A1A1AA]">
          Web Solution
        </span>
      </div>
    </div>
  );
}
