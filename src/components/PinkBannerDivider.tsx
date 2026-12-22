export function PinkBannerDivider() {
  return (
    <section
      aria-label="Destaque do método"
      className="relative w-full overflow-hidden bg-[#FF6799] pt-6 pb-8 text-center sm:pt-7 sm:pb-9"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-4">
        <h2 className="font-dancing text-[38px] leading-tight font-semibold text-white sm:text-[50px]">
          Letra feia nunca mais
        </h2>
      </div>

      {/* Bottom Diagonal Opacity-Tilt SVG Shape Divider */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2600 131.1"
          preserveAspectRatio="none"
          className="block h-[19px] w-[calc(100%+1.3px)] rotate-180"
        >
          <path fill="#FFFFFF" d="M0 0L2600 0 2600 69.1 0 0z" />
          <path fill="#FFFFFF" style={{ opacity: 0.5 }} d="M0 0L2600 0 2600 69.1 0 69.1z" />
          <path fill="#FFFFFF" style={{ opacity: 0.25 }} d="M2600 0L0 0 0 130.1 2600 69.1z" />
        </svg>
      </div>
    </section>
  );
}
