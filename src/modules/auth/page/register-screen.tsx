import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
  Radio,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'

import { defaultProfilePath } from '#/core/constants/app-routes'
import { academicCourses } from '#/core/constants/select-options'
import { AuthShell } from '#/modules/auth/components/auth-shell'
import { mockRiotAccount } from '#/modules/riot/mocks/riot.mock'
import { lookupRiotAccount } from '#/modules/riot/services/riot-api'
import { Badge } from '#/shared/components/ui/badge'
import { Button } from '#/shared/components/ui/button'
import { Card } from '#/shared/components/ui/card'
import { Input } from '#/shared/components/ui/input'
import { saveAuthSession } from '#/shared/services/auth-session'

import type { AuthStep } from '#/modules/auth/types/auth.types'
import type {
  RiotLookupAccount,
  RiotLookupResult,
} from '#/modules/riot/types/riot.types'

type Credentials = {
  fullName: string
  email: string
  password: string
  confirmPassword: string
}

type RiotId = {
  gameName: string
  tagLine: string
}

const initialCredentials: Credentials = {
  fullName: 'Leonardo Ramos',
  email: 'leonardo.ramos002@edu.pucrs.br',
  password: '',
  confirmPassword: '',
}

const initialRiotId: RiotId = {
  gameName: 'Yahkiin',
  tagLine: 'BR1',
}

function Field({
  error,
  label,
  ...props
}: React.ComponentProps<typeof Input> & { error?: string; label: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
        {label}
      </span>
      <Input aria-invalid={Boolean(error)} {...props} />
      {error ? (
        <span className="flex items-center gap-1 text-xs text-[#ff9baf]">
          <AlertCircle className="size-3.5" />
          {error}
        </span>
      ) : null}
    </label>
  )
}

function RiotAccountCard({ account }: { account: RiotLookupAccount }) {
  return (
    <Card className="border-[#6deee0]/40 bg-[#2f282e] p-4 shadow-[0_0_22px_rgba(109,238,224,0.1)]">
      <div className="flex items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-full border border-[#6deee0] bg-gradient-to-br from-[#6deee0] via-[#640168] to-[#130c12] font-display font-extrabold text-white">
          {account.gameName.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate font-display text-lg font-bold text-white">
              {account.gameName}#{account.tagLine}
            </h2>
            <CheckCircle2 className="size-4 shrink-0 text-[#6deee0]" />
          </div>
          <p className="mt-1 text-sm text-[#d4c1ce]">
            Nível {account.summonerLevel} · servidor {account.platform}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[#50434e] pt-3">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
          Ranked Solo/Duo
        </span>
        {account.rankedSolo ? (
          <span className="font-display text-sm font-bold text-[#ffaaf7]">
            {account.rankedSolo.tier} {account.rankedSolo.division} ·{' '}
            {account.rankedSolo.leaguePoints} LP
          </span>
        ) : (
          <Badge variant="subtle">Unranked</Badge>
        )}
      </div>
    </Card>
  )
}

export function RegisterScreen() {
  const [step, setStep] = useState<AuthStep>('credentials')
  const [credentials, setCredentials] = useState(initialCredentials)
  const [verificationCode, setVerificationCode] = useState('')
  const [course, setCourse] = useState('Engenharia de Software')
  const [riotId, setRiotId] = useState(initialRiotId)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [lookupState, setLookupState] = useState<RiotLookupResult | null>(null)
  const [riotAccount, setRiotAccount] = useState<RiotLookupAccount | null>(null)
  const [isLookingUp, setIsLookingUp] = useState(false)

  function updateCredentials(field: keyof Credentials, value: string) {
    setCredentials((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  function validateCredentials() {
    const nextErrors: Record<string, string> = {}

    if (credentials.fullName.trim().length < 3) {
      nextErrors.fullName = 'Informe seu nome completo.'
    }
    if (!/^[^\s@]+@(edu\.)?pucrs\.br$/i.test(credentials.email.trim())) {
      nextErrors.email = 'Use seu e-mail institucional @edu.pucrs.br.'
    }
    if (credentials.password.length < 8) {
      nextErrors.password = 'A senha precisa ter pelo menos 8 caracteres.'
    }
    if (credentials.password !== credentials.confirmPassword) {
      nextErrors.confirmPassword = 'As senhas precisam ser iguais.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmitCredentials() {
    if (validateCredentials()) setStep('verify')
  }

  function handleSubmitVerification() {
    if (verificationCode !== '123456') {
      setErrors({
        verificationCode: 'Código inválido. Use 123456 no protótipo.',
      })
      return
    }

    setErrors({})
    setStep('academic')
  }

  function handleSubmitAcademic() {
    if (!course) {
      setErrors({ course: 'Selecione seu curso.' })
      return
    }

    setErrors({})
    setStep('riot')
  }

  function finishWithAccount(account: RiotLookupAccount) {
    setRiotAccount(account)
    saveAuthSession({
      fullName: credentials.fullName.trim(),
      email: credentials.email.trim().toLowerCase(),
      course,
      riotAccount: account,
      createdAt: new Date().toISOString(),
    })
    setErrors({})
    setStep('complete')
  }

  async function handleLookupRiotAccount() {
    if (!riotId.gameName.trim() || !riotId.tagLine.trim()) {
      setErrors({ riotId: 'Informe o Game Name e a Tag Line.' })
      return
    }

    setErrors({})
    setIsLookingUp(true)
    try {
      const result = await lookupRiotAccount({
        data: {
          gameName: riotId.gameName,
          tagLine: riotId.tagLine,
        },
      })
      setLookupState(result)

      if (result.status === 'found') {
        finishWithAccount(result.account)
      }
    } catch {
      setLookupState({
        status: 'unavailable',
        message: 'Não foi possível consultar a integração agora.',
      })
    } finally {
      setIsLookingUp(false)
    }
  }

  function goBack() {
    if (step === 'verify') setStep('credentials')
    if (step === 'academic') setStep('verify')
    if (step === 'riot') setStep('academic')
  }

  const formContent = (() => {
    if (step === 'credentials') {
      return (
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            handleSubmitCredentials()
          }}
        >
          <Field
            autoComplete="name"
            error={errors.fullName}
            label="Nome completo"
            onChange={(event) =>
              updateCredentials('fullName', event.target.value)
            }
            placeholder="Como devemos chamar você?"
            value={credentials.fullName}
          />
          <Field
            autoComplete="email"
            error={errors.email}
            label="E-mail institucional"
            onChange={(event) => updateCredentials('email', event.target.value)}
            placeholder="nome@edu.pucrs.br"
            type="email"
            value={credentials.email}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              autoComplete="new-password"
              error={errors.password}
              label="Senha"
              onChange={(event) =>
                updateCredentials('password', event.target.value)
              }
              placeholder="Mínimo de 8 caracteres"
              type="password"
              value={credentials.password}
            />
            <Field
              autoComplete="new-password"
              error={errors.confirmPassword}
              label="Confirmar senha"
              onChange={(event) =>
                updateCredentials('confirmPassword', event.target.value)
              }
              placeholder="Repita sua senha"
              type="password"
              value={credentials.confirmPassword}
            />
          </div>
          <Button className="mt-2 w-full" type="submit" size="lg">
            Continuar
            <ArrowRight className="size-4" />
          </Button>
        </form>
      )
    }

    if (step === 'verify') {
      return (
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            handleSubmitVerification()
          }}
        >
          <div className="rounded-sm border border-[#6deee0]/20 bg-[#2f282e] p-4 text-sm leading-6 text-[#d4c1ce]">
            Enviamos um código de 6 dígitos para{' '}
            <strong className="text-white">{credentials.email}</strong>.
            <span className="mt-2 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#6deee0]">
              Protótipo: use o código 123456
            </span>
          </div>
          <Field
            autoComplete="one-time-code"
            error={errors.verificationCode}
            inputMode="numeric"
            label="Código de verificação"
            maxLength={6}
            onChange={(event) => {
              setVerificationCode(event.target.value.replace(/\D/g, ''))
              setErrors({})
            }}
            placeholder="000000"
            value={verificationCode}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              className="sm:flex-1"
              onClick={goBack}
              type="button"
              variant="ghost"
            >
              <ArrowLeft className="size-4" />
              Voltar
            </Button>
            <Button className="sm:flex-[2]" type="submit" size="lg">
              Verificar e continuar
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </form>
      )
    }

    if (step === 'academic') {
      return (
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            handleSubmitAcademic()
          }}
        >
          <div className="flex items-center gap-3 rounded-sm border border-[#50434e] bg-[#2f282e] p-3">
            <UserRound className="size-5 text-[#6deee0]" />
            <div>
              <div className="font-display text-sm font-bold text-white">
                {credentials.fullName}
              </div>
              <div className="text-xs text-[#d4c1ce]">Aluno PUCRS</div>
            </div>
          </div>
          <label className="flex flex-col gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
              Curso
            </span>
            <select
              aria-invalid={Boolean(errors.course)}
              className="h-11 rounded-sm border-b border-[#50434e] bg-[#2f282e] px-3 text-sm text-[#eddfe7] outline-none transition-colors focus:border-[#6deee0]"
              onChange={(event) => {
                setCourse(event.target.value)
                setErrors({})
              }}
              value={course}
            >
              <option value="">Selecione seu curso</option>
              {academicCourses.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.course ? (
              <span className="flex items-center gap-1 text-xs text-[#ff9baf]">
                <AlertCircle className="size-3.5" />
                {errors.course}
              </span>
            ) : null}
          </label>
          <p className="text-xs leading-5 text-[#9d8c98]">
            O curso é usado para organizar os rankings da comunidade e pode ser
            atualizado depois no seu perfil.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              className="sm:flex-1"
              onClick={goBack}
              type="button"
              variant="ghost"
            >
              <ArrowLeft className="size-4" />
              Voltar
            </Button>
            <Button className="sm:flex-[2]" type="submit" size="lg">
              Continuar
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </form>
      )
    }

    if (step === 'riot') {
      const showLookupMessage = lookupState && lookupState.status !== 'found'

      return (
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            void handleLookupRiotAccount()
          }}
        >
          <div className="rounded-sm border border-[#6deee0]/20 bg-[#2f282e] p-4 text-sm leading-6 text-[#d4c1ce]">
            Conecte sua conta usando o Riot ID. Não informe sua senha da Riot
            aqui. A consulta é feita no servidor e considera apenas o servidor
            BR e a fila Ranked Solo/Duo.
          </div>
          <div className="grid gap-5 sm:grid-cols-[1fr_120px]">
            <Field
              autoComplete="off"
              error={errors.riotId}
              label="Game Name"
              onChange={(event) => {
                setRiotId((current) => ({
                  ...current,
                  gameName: event.target.value,
                }))
                setLookupState(null)
                setErrors({})
              }}
              placeholder="Yahkiin"
              value={riotId.gameName}
            />
            <Field
              autoComplete="off"
              label="Tag Line"
              onChange={(event) => {
                setRiotId((current) => ({
                  ...current,
                  tagLine: event.target.value,
                }))
                setLookupState(null)
                setErrors({})
              }}
              placeholder="BR1"
              value={riotId.tagLine}
            />
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            <Radio className="size-4 text-[#6deee0]" />
            Região conectada: BR
          </div>
          {showLookupMessage ? (
            <div className="rounded-sm border border-[#c9cb86]/40 bg-[#c9cb86]/10 p-4 text-sm leading-6 text-[#e5e1b5]">
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>{lookupState.message}</span>
              </div>
              {lookupState.status === 'not_configured' ? (
                <Button
                  className="mt-4 w-full sm:w-auto"
                  onClick={() => finishWithAccount(mockRiotAccount)}
                  type="button"
                  variant="outline"
                >
                  Continuar com conta demonstrativa
                </Button>
              ) : null}
            </div>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              className="sm:flex-1"
              onClick={goBack}
              type="button"
              variant="ghost"
            >
              <ArrowLeft className="size-4" />
              Voltar
            </Button>
            <Button
              className="sm:flex-[2]"
              disabled={isLookingUp}
              type="submit"
              size="lg"
            >
              {isLookingUp ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <ExternalLink className="size-4" />
              )}
              {isLookingUp ? 'Consultando Riot API...' : 'Consultar conta'}
            </Button>
          </div>
        </form>
      )
    }

    return (
      <div className="flex flex-col gap-5">
        <div className="flex flex-col items-center gap-3 rounded-sm border border-[#6deee0]/30 bg-[#2f282e] p-6 text-center">
          <CheckCircle2 className="size-10 text-[#6deee0]" />
          <h2 className="font-display text-xl font-bold text-white">
            Conta criada com sucesso
          </h2>
          <p className="text-sm leading-6 text-[#d4c1ce]">
            Seu perfil foi preparado para entrar no ranking da temporada atual.
          </p>
        </div>
        {riotAccount ? <RiotAccountCard account={riotAccount} /> : null}
        <Button
          className="w-full"
          onClick={() => {
            window.location.href = defaultProfilePath
          }}
          size="lg"
        >
          Ir para meu perfil
          <ArrowRight className="size-4" />
        </Button>
      </div>
    )
  })()

  return (
    <AuthShell
      currentStep={step === 'complete' ? undefined : step}
      description="Crie sua conta, valide seu vínculo com a PUCRS e conecte seu Riot ID."
      eyebrow="Entrar no ranking"
      title={
        step === 'complete' ? 'Tudo pronto para competir.' : 'Crie sua conta'
      }
    >
      {formContent}
      {step !== 'complete' ? (
        <p className="mt-6 text-center text-sm text-[#d4c1ce]">
          Já possui uma conta?{' '}
          <a
            className="font-bold text-[#6deee0] hover:text-[#ffaaf7]"
            href="/login"
          >
            Entrar
          </a>
        </p>
      ) : null}
    </AuthShell>
  )
}
