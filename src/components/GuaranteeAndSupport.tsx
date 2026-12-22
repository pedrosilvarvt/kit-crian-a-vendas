import { MessageCircle, ShieldCheck } from 'lucide-react';
import { ASSETS, WHATSAPP_URL } from '../data/kitData';

export function GuaranteeAndSupport() {
  return (
    <>
      {/* 7-Day Guarantee Section */}
      <section aria-labelledby="guarantee-heading" className="w-full bg-white py-12 sm:py-14">
        <div className="mx-auto flex max-w-[660px] flex-col items-center px-4 text-center">
          <img
            src={ASSETS.guaranteeSeal}
            alt="Selo de garantia de 7 dias"
            width={220}
            height={220}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-auto w-[190px] object-contain sm:w-[230px]"
          />

          <h2
            id="guarantee-heading"
            className="font-fredoka mt-4 text-[27px] leading-snug font-medium text-[#202020] sm:text-[42px]"
          >
            Satisfação garantida ou seu dinheiro de volta!
          </h2>

          <p className="mt-3 max-w-[580px] text-[16px] leading-relaxed text-[#2A2A2A] sm:text-[19px]">
            Aqui, sua satisfação vem em primeiro lugar! Por isso, oferecemos{' '}
            <strong>garantia de 7 dias</strong>: se o produto não atender às suas expectativas,
            você pode solicitar o reembolso total dentro desse prazo. Simples assim!
          </p>
        </div>
      </section>

      {/* Support / FAQ WhatsApp Section */}
      <section aria-labelledby="faq-heading" className="w-full bg-[#F5F5F5] py-10 pb-12">
        <div className="mx-auto flex max-w-[600px] flex-col items-center px-4 text-center">
          <h2
            id="faq-heading"
            className="font-fredoka text-[42px] leading-tight font-medium text-[#202020] sm:text-[50px]"
          >
            Dúvidas?
          </h2>

          <p className="mt-1 text-[17px] font-semibold text-[#333333]">Fale pelo WhatsApp</p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2.5 rounded-[21px] bg-[#1FB826] px-7 py-3.5 text-[20px] font-medium text-white shadow-sm transition-all duration-150 hover:scale-[1.02] hover:bg-[#199e20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168D1F] sm:text-[24px]"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
            <span>Conversar no WhatsApp</span>
          </a>

          {/* Verified Publisher Trust Note */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-600 shadow-2xs sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-[#1FB826]" aria-hidden="true" />
            <span>Editora Ebookteca — Atendimento verificado</span>
          </div>
        </div>
      </section>
    </>
  );
}
