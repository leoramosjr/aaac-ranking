import { Check, ShieldCheck } from 'lucide-react'

import { BrandMark } from '#/components/aaac/brand-mark'
import { SiteHeader } from '#/components/aaac/site-header'
import { Card, CardContent } from '#/components/ui/card'

export type AuthStep =
  'credentials' | 'verify' | 'academic' | 'riot' | 'complete'

const steps: Array<{ id: AuthStep; label: string }> = [
  { id: 'credentials', label: 'Conta' },
  { id: 'verify', label: 'Verificação' },
  { id: 'academic', label: 'PUCRS' },
  { id: 'riot', label: 'Riot ID' },
]

type AuthShellProps = {
  currentStep?: AuthStep
  eyebrow: string
  title: string
  description: string
  children: React.ReactNode
}

export function AuthShell({
  children,
  currentStep,
  description,
  eyebrow,
  title,
}: AuthShellProps) {
  const currentIndex = currentStep
    ? steps.findIndex((step) => step.id === currentStep)
    : -1

  return (
    <div className="min-h-screen bg-[#181117] text-[#eddfe7] selection:bg-[#6deee0] selection:text-[#181117]">
      <div className="tech-grid fixed inset-0" />
      <SiteHeader />
      <main className="relative z-10 mx-auto flex w-full max-w-6xl justify-center px-4 pb-16 pt-8 sm:px-8 md:pt-12 lg:px-12">
        <div className="w-full max-w-xl">
          <div className="mb-6 flex justify-center lg:hidden">
            <a href="/" aria-label="AAAC Raposas — início">
              <BrandMark compact />
            </a>
          </div>
          <Card className="overflow-hidden border-[#50434e] bg-[#21191f] shadow-[0_18px_60px_rgba(0,0,0,0.28)]">
            <div className="h-1 bg-gradient-to-r from-[#640168] via-[#8a008e] to-[#6deee0]" />
            <CardContent className="p-5 sm:p-8">
              <div className="mb-7">
                <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6deee0]">
                  <ShieldCheck className="size-4" />
                  {eyebrow}
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {title}
                </h1>
                <p className="mt-2 text-sm leading-6 text-[#d4c1ce]">
                  {description}
                </p>
              </div>

              {currentStep ? (
                <ol
                  className="mb-8 grid grid-cols-4 gap-1"
                  aria-label="Etapas do cadastro"
                >
                  {steps.map((step, index) => {
                    const isComplete = index < currentIndex
                    const isCurrent = index === currentIndex

                    return (
                      <li key={step.id} className="flex min-w-0 flex-col gap-2">
                        <div
                          className={
                            isComplete || isCurrent
                              ? 'h-1 rounded-full bg-[#6deee0] shadow-[0_0_10px_rgba(109,238,224,0.5)]'
                              : 'h-1 rounded-full bg-[#50434e]'
                          }
                        />
                        <span
                          className={
                            isCurrent
                              ? 'truncate font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[#ffaaf7]'
                              : 'truncate font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[#d4c1ce]'
                          }
                        >
                          {isComplete ? (
                            <Check className="mr-1 inline size-3" />
                          ) : null}
                          {step.label}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              ) : null}

              {children}
            </CardContent>
          </Card>
          <p className="mt-6 text-center text-[11px] leading-5 text-[#9d8c98]">
            AAAC Ranking não é endossado pela Riot Games e não reflete as
            opiniões de pessoas oficialmente envolvidas com suas propriedades.
          </p>
        </div>
      </main>
    </div>
  )
}
