import { HOW_IT_WORKS_STEPS } from '../data/kitData';

export function HowItWorksSection() {
  return (
    <section aria-labelledby="how-it-works-heading" className="mt-14 w-full">
      {/* Yellow Header Band */}
      <div className="w-full bg-[#FFF684] py-6 text-center sm:py-8">
        <h2
          id="how-it-works-heading"
          className="font-fredoka text-[42px] leading-none font-semibold text-[#202020] sm:text-[64px] lg:text-[70px]"
        >
          Como Funciona?
        </h2>
      </div>

      {/* 3 Dashed Cyan Cards */}
      <div className="mx-auto mt-10 max-w-[680px] space-y-6 px-4">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <div
            key={step.id}
            className="flex flex-row items-center gap-4 rounded-[15px] border-2 border-dashed border-[#4CCBD4] bg-white px-4 py-4 shadow-[0_0_10px_0_rgba(76,203,212,0.45)] sm:gap-6 sm:px-6 sm:py-5"
          >
            <div className="w-[72px] shrink-0 sm:w-[96px]">
              <img
                src={step.image}
                alt={step.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="flex-1 text-left">
              <div className="flex items-baseline gap-2">
                <span className="font-fredoka text-sm font-semibold text-[#4CCBD4]">
                  {step.stepNumber}.
                </span>
                <h3 className="font-fredoka text-[21px] leading-tight font-semibold text-[#202020] sm:text-[26px]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-1 text-[15px] leading-relaxed text-[#272727] sm:text-[18px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
