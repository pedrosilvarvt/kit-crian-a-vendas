import { useEffect, useState } from 'react';
import { CheckCircle2, FileText } from 'lucide-react';
import {
  ASSETS,
  OFFER_EXTRA_ITEMS,
  OFFER_INCLUDED_ITEMS,
  buildCheckoutUrl,
} from '../data/kitData';
import { trackAddToCart } from '../lib/metaPixel';

const COUNTDOWN_STORAGE_KEY = 'kit_caligrafia_offer_deadline';
const INITIAL_DURATION_MS = (2 * 3600 + 47 * 60 + 19) * 1000; // 02h 47m 19s

function getInitialRemainingSeconds(): number {
  if (typeof window === 'undefined') {
    return Math.floor(INITIAL_DURATION_MS / 1000);
  }

  try {
    const saved = window.sessionStorage.getItem(COUNTDOWN_STORAGE_KEY);
    const now = Date.now();
    if (saved) {
      const deadline = Number(saved);
      const diffSec = Math.floor((deadline - now) / 1000);
      if (diffSec > 0) {
        return diffSec;
      }
    }
    const newDeadline = now + INITIAL_DURATION_MS;
    window.sessionStorage.setItem(COUNTDOWN_STORAGE_KEY, String(newDeadline));
    return Math.floor(INITIAL_DURATION_MS / 1000);
  } catch {
    return Math.floor(INITIAL_DURATION_MS / 1000);
  }
}

export function OfferSection() {
  const [secondsLeft, setSecondsLeft] = useState<number>(() => getInitialRemainingSeconds());
  const [checkoutHref, setCheckoutHref] = useState<string>(() => buildCheckoutUrl());

  useEffect(() => {
    setCheckoutHref(buildCheckoutUrl());
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const resetSeconds = Math.floor(INITIAL_DURATION_MS / 1000);
          try {
            window.sessionStorage.setItem(
              COUNTDOWN_STORAGE_KEY,
              String(Date.now() + INITIAL_DURATION_MS),
            );
          } catch {
            // ignore storage failures
          }
          return resetSeconds;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section aria-labelledby="offer-heading" className="mt-14 w-full">
      {/* Pink Header Band */}
      <div className="w-full bg-[#FF6799] py-6 text-center sm:py-8">
        <h2
          id="offer-heading"
          className="font-fredoka text-[42px] leading-none font-semibold text-white sm:text-[64px] lg:text-[70px]"
        >
          Oferta Exclusiva
        </h2>
      </div>

      {/* Warm Peach Backdrop Offer Card */}
      <div id="oft" className="w-full bg-[#FFDEB5]/60 px-3 py-12 sm:px-4 sm:py-16">
        <div className="mx-auto max-w-[600px] rounded-[15px] border-2 border-dashed border-[#181818]/40 bg-white px-4 pt-5 pb-12 shadow-sm sm:px-8">
          {/* Red Urgent Ribbon */}
          <div className="bg-[#FF3232] px-3 py-2 text-center">
            <h3 className="font-montserrat text-[22px] leading-tight font-bold tracking-wide text-white sm:text-[32px]">
              OFERTA ESPECIAL <span className="font-normal">APENAS HOJE!!!</span>
            </h3>
          </div>

          {/* Countdown */}
          <div className="mt-5 text-center">
            <p className="font-montserrat text-[22px] font-bold text-[#FF0000] sm:text-[28px]">
              ESSA OFERTA TERMINA EM:
            </p>

            <div
              className="mx-auto mt-3 grid max-w-[380px] grid-cols-3 gap-2.5 sm:gap-3"
              role="timer"
              aria-live="off"
              aria-label="Contagem regressiva da oferta"
            >
              <div className="flex flex-col items-center justify-center rounded-[18px] border-2 border-[#FF0000] bg-white py-2.5">
                <span className="font-montserrat text-[32px] leading-none font-bold text-[#FF0000] sm:text-[40px] tabular-nums">
                  {hours}
                </span>
                <span className="mt-1 text-[13px] font-medium text-[#FF0000] sm:text-[15px]">
                  Horas
                </span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-[18px] border-2 border-[#FF0000] bg-white py-2.5">
                <span className="font-montserrat text-[32px] leading-none font-bold text-[#FF0000] sm:text-[40px] tabular-nums">
                  {minutes}
                </span>
                <span className="mt-1 text-[13px] font-medium text-[#FF0000] sm:text-[15px]">
                  Minutos
                </span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-[18px] border-2 border-[#FF0000] bg-white py-2.5">
                <span className="font-montserrat text-[32px] leading-none font-bold text-[#FF0000] sm:text-[40px] tabular-nums">
                  {seconds}
                </span>
                <span className="mt-1 text-[13px] font-medium text-[#FF0000] sm:text-[15px]">
                  Segundos
                </span>
              </div>
            </div>
          </div>

          {/* Bundle Mockup */}
          <div className="mt-6 flex justify-center">
            <img
              src={ASSETS.comboOffer}
              alt="Atividades fáceis de aplicar — Kit Completo em PDF"
              width={400}
              height={400}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-auto w-full max-w-[320px] object-contain sm:max-w-[360px]"
            />
          </div>

          {/* What You Will Receive */}
          <div className="mt-3 text-center">
            <h3 className="font-montserrat text-[24px] font-bold text-[#030303] sm:text-[28px]">
              Você vai receber...
            </h3>

            <div className="mt-3 inline-flex items-center gap-2 rounded-[21px] border-2 border-black bg-white px-6 py-2 font-medium text-black">
              <FileText className="h-5 w-5 text-black" aria-hidden="true" />
              <span className="text-[18px] sm:text-[22px]">MATERIAL EM PDF</span>
            </div>
          </div>

          {/* Included Notebooks Checklist */}
          <ul className="mx-auto mt-5 max-w-[400px] divide-y divide-neutral-200">
            {OFFER_INCLUDED_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 py-2">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 fill-[#19B90A] text-white"
                  aria-hidden="true"
                />
                <span className="font-montserrat text-[16px] font-medium text-[#111111] sm:text-[19px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* Bonus Checklist */}
          <div className="mt-6 text-center">
            <h4 className="font-montserrat text-[22px] font-bold text-[#030303] sm:text-[26px]">
              +EXTRA
            </h4>
          </div>

          <ul className="mx-auto mt-2 max-w-[400px] divide-y divide-neutral-200">
            {OFFER_EXTRA_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 py-2">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 fill-[#19B90A] text-white"
                  aria-hidden="true"
                />
                <span className="font-montserrat text-[16px] font-medium text-[#111111] sm:text-[19px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* Price Block */}
          <div className="mt-7 text-center">
            <p className="font-montserrat text-[20px] font-bold text-[#030303] sm:text-[24px] tabular-nums">
              De <del className="text-[#FF0000]">37,90</del> Por Apenas
            </p>
            <div className="font-montserrat mt-1 flex items-baseline justify-center gap-2 text-[#26C021] tabular-nums">
              <span className="text-[28px] font-bold sm:text-[34px]">R$</span>
              <span className="text-[72px] leading-none font-bold tracking-tight sm:text-[96px]">
                15,00
              </span>
            </div>
          </div>

          {/* Checkout CTA */}
          <div className="mt-6 flex justify-center">
            <a
              href={checkoutHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackAddToCart}
              className="inline-flex w-full max-w-[420px] items-center justify-center rounded-[6px] px-6 py-4 text-center text-[26px] font-semibold tracking-wide text-white shadow-md transition-transform duration-150 hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168D1F] sm:text-[36px]"
              style={{
                backgroundImage: 'linear-gradient(180deg, #1FB826 88%, #168D1F 100%)',
              }}
            >
              COMPRAR AGORA
            </a>
          </div>

          {/* Accepted Payment Methods */}
          <div className="mt-6 flex justify-center">
            <img
              src={ASSETS.paymentMethodsLarge}
              alt="Formas de pagamento aceitas: Cartão de crédito, Pix e Boleto"
              width={1024}
              height={145}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-auto w-full max-w-[380px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
