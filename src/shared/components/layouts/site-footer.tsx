import { BrandMark } from '#/shared/components/brand-mark'

export function SiteFooter() {
  return (
    <footer className="relative z-10 flex w-full flex-col items-center gap-4 border-t-2 border-[#6deee0]/20 bg-[#181117] px-4 py-10 pb-28 sm:px-8 md:pb-8 lg:px-12">
      <BrandMark />
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
        {['Suporte', 'Privacidade', 'Termos', 'Instagram', 'Twitter'].map(
          (item) => (
            <a
              key={item}
              href="#about"
              className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce] underline decoration-[#50434e] underline-offset-4 transition-colors hover:text-[#6deee0]"
            >
              {item}
            </a>
          ),
        )}
      </div>
      <p className="text-center text-sm text-[#d4c1ce]">
        © 2024 AAAC Raposas — Diretório de E-sports da PUCRS
      </p>
      <p className="max-w-3xl text-center text-[10px] leading-5 text-[#9d8c98]">
        AAAC Ranking is not endorsed by Riot Games and does not reflect the
        views or opinions of Riot Games or anyone officially involved in
        producing or managing Riot Games properties. Riot Games and all
        associated properties are trademarks or registered trademarks of Riot
        Games, Inc.
      </p>
    </footer>
  )
}
