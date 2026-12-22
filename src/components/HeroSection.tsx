import { CheckCircle2 } from 'lucide-react';
import { ASSETS, BENEFITS_LIST } from '../data/kitData';

export function HeroSection() {
  return (
    <header className="w-full bg-white">
      {/* Headline Banner */}
      <div className="mx-auto max-w-5xl px-4 pt-7 pb-3 text-center sm:pt-9">
        <h1 className="font-poppins text-balance text-[28px] leading-[1.25] font-normal tracking-tight text-[#181818] sm:text-[38px] lg:text-[44px]">
          Conheça o{' '}
          <strong className="font-bold">KIT COMPLETO COM 350 ATIVIDADES DE CALIGRAFIA</strong>,
          desenvolvido para crianças do 1º ao 6º ano.
        </h1>
      </div>

      {/* Main Hero Gradient Stage */}
      <div
        className="w-full py-6 sm:py-10 lg:min-h-[640px] lg:py-12"
        style={{
          backgroundImage: 'linear-gradient(180deg, #FFFFFF 0%, rgba(255, 222, 181, 0.46) 100%)',
        }}
      >
        <div className="mx-auto grid max-w-[1060px] grid-cols-1 items-center gap-8 px-4 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Product Combo Mockup */}
          <div className="flex justify-center lg:col-span-6">
            <img
              src={ASSETS.comboHero}
              alt="Combo completo com 350 atividades de caligrafia fáceis de aplicar"
              width={1080}
              height={1080}
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-auto w-full max-w-[420px] object-contain drop-shadow-sm sm:max-w-[480px] lg:max-w-[520px]"
            />
          </div>

          {/* Right Column: Benefits + Pricing + Primary CTA */}
          <div className="flex flex-col items-center lg:col-span-6 lg:items-start">
            <h2 className="font-fredoka text-[42px] leading-tight font-semibold text-[#181818] sm:text-[54px] lg:text-[60px]">
              Benefícios
            </h2>

            <div className="mt-3 w-full max-w-[460px] rounded-[15px] border-2 border-dashed border-[#4CCBD4] bg-white/65 px-4 py-4 backdrop-blur-[2px]">
              <ul className="space-y-2.5">
                {BENEFITS_LIST.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 fill-[#4CCBD4] text-white"
                      aria-hidden="true"
                    />
                    <span className="text-[17px] leading-snug font-normal text-[#1F1F1F] sm:text-[19px]">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing Block */}
            <div className="mt-5 text-center lg:text-left">
              <p className="font-fredoka text-[32px] leading-none text-[#333333] sm:text-[36px] tabular-nums">
                De{' '}
                <del className="font-bold text-[#FF0000]">R$ 37,90</del>
              </p>
              <p className="font-fredoka mt-1 text-[44px] leading-none text-[#333333] sm:text-[50px] tabular-nums">
                Por{' '}
                <strong className="font-semibold text-[#1FB826]">R$ 15,00</strong>
              </p>
            </div>

            {/* Primary CTA */}
            <div className="mt-6 flex w-full justify-center lg:justify-start">
              <a
                href="#oft"
                className="inline-flex items-center justify-center rounded-md px-12 py-4 text-[26px] font-semibold tracking-wide text-white shadow-md transition-transform duration-150 hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168D1F] sm:px-14 sm:text-[30px]"
                style={{
                  backgroundImage: 'linear-gradient(180deg, #1FB826 88%, #168D1F 100%)',
                }}
              >
                EU QUERO
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
