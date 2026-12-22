import { BookOpenCheck, Palette, PenTool, PencilLine, Sparkles } from 'lucide-react';
import { KIT_MODULES, type KitModule } from '../data/kitData';

function ModuleIcon({ name }: { name: KitModule['iconName'] }) {
  const iconClass = 'h-5 w-5 shrink-0 text-[#FF6799]';
  switch (name) {
    case 'pencil':
      return <PencilLine className={iconClass} aria-hidden="true" />;
    case 'letters':
      return <BookOpenCheck className={iconClass} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
  }
}

export function ModulesSection() {
  return (
    <section aria-labelledby="modules-heading" className="mt-10 w-full">
      {/* Yellow Header Band */}
      <div className="w-full bg-[#FFF684] py-6 text-center sm:py-8">
        <h2
          id="modules-heading"
          className="font-fredoka text-[44px] leading-none font-semibold text-[#202020] sm:text-[64px] lg:text-[70px]"
        >
          Conteúdo
        </h2>
      </div>

      {/* 5 Modules Grid */}
      <div className="mx-auto mt-9 max-w-[1080px] px-4">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-x-10 md:gap-y-9">
          {KIT_MODULES.map((mod, index) => {
            const isLastOdd = index === KIT_MODULES.length - 1;
            return (
              <article
                key={mod.id}
                className={`flex flex-row items-center gap-4 rounded-2xl border border-neutral-100 bg-white p-3.5 shadow-xs sm:p-4 ${
                  isLastOdd ? 'md:col-span-2 md:mx-auto md:max-w-[520px]' : ''
                }`}
              >
                <div className="w-[34%] shrink-0 sm:w-[42%]">
                  <img
                    src={mod.image}
                    alt={mod.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-square h-auto w-full rounded-xl object-contain"
                  />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <ModuleIcon name={mod.iconName} />
                    <h3 className="font-fredoka text-[22px] leading-tight font-semibold text-[#181818] sm:text-[28px]">
                      {mod.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#3B3B3B] sm:text-[17px]">
                    {mod.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
