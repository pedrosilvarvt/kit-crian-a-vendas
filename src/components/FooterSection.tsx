import { Instagram, Mail, Phone } from 'lucide-react';
import { ASSETS } from '../data/kitData';

export function FooterSection() {
  return (
    <footer className="w-full">
      {/* Copyright Notice Band */}
      <div className="w-full bg-[#F3F3F3] py-8">
        <div className="mx-auto max-w-[680px] px-4 text-center">
          <h2 className="font-fredoka text-[26px] font-medium text-[#202020] sm:text-[30px]">
            Direitos Autorais
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#2A2A2A]">
            <strong>© Editora Ebookteca – Todos os direitos reservados.</strong>
            <br />
            Este material foi criado com dedicação para incentivar o aprendizado de forma lúdica e
            eficiente. A reprodução, distribuição ou comercialização sem autorização é proibida.
            Valorize o trabalho de quem educa!
          </p>
        </div>
      </div>

      {/* Payment & Contact Footer */}
      <div className="w-full bg-white py-10">
        <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-8 px-4 sm:grid-cols-2">
          {/* Payment & Security */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-fredoka text-[26px] font-medium text-[#202020] sm:text-[30px]">
              Formas de Pagamento
            </h2>
            <div className="mt-4 flex flex-col items-center gap-3">
              <img
                src={ASSETS.footerPaymentStrip}
                alt="Pix e Mercado Pago"
                width={290}
                height={104}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-auto w-[240px] object-contain"
              />
              <img
                src={ASSETS.footerSecuritySeal}
                alt="Site protegido com certificado de segurança SSL"
                width={330}
                height={67}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-auto w-[260px] object-contain"
              />
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-fredoka text-[26px] font-medium text-[#202020] sm:text-[30px]">
              Contato
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-[#2A2A2A]">
              <li className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4 text-[#45C8FF]" aria-hidden="true" />
                <a
                  href="tel:+5599984263075"
                  className="transition-colors hover:text-[#181818] hover:underline"
                >
                  (99) 98426-3075
                </a>
              </li>
              <li className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4 text-[#45C8FF]" aria-hidden="true" />
                <a
                  href="mailto:contatoebookoteca@gmail.com"
                  className="transition-colors hover:text-[#181818] hover:underline"
                >
                  contatoebookoteca@gmail.com
                </a>
              </li>
              <li className="flex items-center justify-center gap-2">
                <Instagram className="h-4 w-4 text-[#45C8FF]" aria-hidden="true" />
                <a
                  href="https://instagram.com/atividadescursiva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#181818] hover:underline"
                >
                  @atividadescursiva
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
