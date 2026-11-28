import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
  Radio,
} from 'lucide-react'
import { useState } from 'react'

import { ApiError } from '#/core/api/client'
import { useCourses } from '#/core/hooks/use-courses'
import { AuthShell } from '#/modules/auth/components/auth-shell'
import {
  useLogin,
  useRegister,
  useResendVerification,
  useVerifyEmail,
} from '#/modules/auth/hooks/use-auth'
import { useLinkRiotAccount } from '#/modules/profile/hooks/use-me'
import { Badge } from '#/shared/components/ui/badge'
import { Button } from '#/shared/components/ui/button'
import { Card } from '#/shared/components/ui/card'
import { Input } from '#/shared/components/ui/input'

import type { AuthStep } from '#/modules/auth/types/auth.types'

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
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const initialRiotId: RiotId = { gameName: '', tagLine: '' }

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

export function RegisterScreen() {
  const [step, setStep] = useState<AuthStep>('credentials')
  const [credentials, setCredentials] = useState(initialCredentials)
  const [courseId, setCourseId] = useState<number | ''>('')
  const [verificationCode, setVerificationCode] = useState('')
  const [riotId, setRiotId] = useState(initialRiotId)
  const [linkedRiotId, setLinkedRiotId] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const coursesQuery = useCourses()
  const registerMutation = useRegister()
  const verifyEmailMutation = useVerifyEmail()
  const resendVerificationMutation = useResendVerification()
  const loginMutation = useLogin()
  const linkRiotAccountMutation = useLinkRiotAccount()

  function updateCredentials(field: keyof Credentials, value: string) {
    setCredentials((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  function validateCredentials() {
    const nextErrors: Record<string, string> = {}

    if (credentials.fullName.trim().length < 3) {
      nextErrors.fullName = 'Informe seu nome completo.'
    }
    if (!/^[^\s@]+@edu\.pucrs\.br$/i.test(credentials.email.trim())) {
      nextErrors.email = 'Use seu e-mail institucional @edu.pucrs.br.'
    }
    if (credentials.password.length < 8) {
      nextErrors.password = 'A senha precisa ter pelo menos 8 caracteres.'
    }
    if (credentials.password !== credentials.confirmPassword) {
      nextErrors.confirmPassword = 'As senhas precisam ser iguais.'
    }
    if (!courseId) {
      nextErrors.course = 'Selecione seu curso.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmitCredentials() {
    if (!validateCredentials() || !courseId) return

    try {
      await registerMutation.mutateAsync({
        fullName: credentials.fullName.trim(),
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
        courseId,
      })
      setErrors({})
      setStep('verify')
    } catch (error) {
      setErrors({
        form:
          error instanceof ApiError
            ? error.message
            : 'Não foi possível criar sua conta agora.',
      })
    }
  }

  async function handleSubmitVerification() {
    try {
      await verifyEmailMutation.mutateAsync({
        email: credentials.email.trim().toLowerCase(),
        code: verificationCode.trim(),
      })
      const loginResult = await loginMutation.mutateAsync({
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      })
      void loginResult
      setErrors({})
      setStep('riot')
    } catch (error) {
      setErrors({
        verificationCode:
          error instanceof ApiError
            ? error.message
            : 'Não foi possível verificar o código agora.',
      })
    }
  }

  async function handleResendVerification() {
    try {
      await resendVerificationMutation.mutateAsync(
        credentials.email.trim().toLowerCase(),
      )
    } catch {
      // reenvio é best-effort; nenhuma ação adicional necessária aqui
    }
  }

  async function handleLookupRiotAccount() {
    if (!riotId.gameName.trim() || !riotId.tagLine.trim()) {
      setErrors({ riotId: 'Informe o Game Name e a Tag Line.' })
      return
    }

    setErrors({})
    try {
      const account = await linkRiotAccountMutation.mutateAsync({
        gameName: riotId.gameName.trim(),
        tagLine: riotId.tagLine.trim().replace(/^#/, ''),
        region: 'BR1',
      })
      setLinkedRiotId(`${account.gameName}#${account.tagLine}`)
      setStep('complete')
    } catch (error) {
      setErrors({
        riotId:
          error instanceof ApiError
            ? error.message
            : 'Não foi possível consultar a integração agora.',
      })
    }
  }

  function goBack() {
    if (step === 'verify') setStep('credentials')
    if (step === 'riot') setStep('verify')
  }

  const formContent = (() => {
    if (step === 'credentials') {
      return (
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            void handleSubmitCredentials()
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
          <label className="flex flex-col gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
              Curso
            </span>
            <select
              aria-invalid={Boolean(errors.course)}
              className="h-11 rounded-sm border-b border-[#50434e] bg-[#2f282e] px-3 text-sm text-[#eddfe7] outline-none transition-colors focus:border-[#6deee0]"
              onChange={(event) => {
                setCourseId(event.target.value ? Number(event.target.value) : '')
                setErrors((current) => ({ ...current, course: '' }))
              }}
              value={courseId}
            >
              <option value="">
                {coursesQuery.isPending
                  ? 'Carregando cursos...'
                  : 'Selecione seu curso'}
              </option>
              {(coursesQuery.data ?? []).map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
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
          {errors.form ? (
            <span className="flex items-center gap-1 text-xs text-[#ff9baf]">
              <AlertCircle className="size-3.5" />
              {errors.form}
            </span>
          ) : null}
          <Button
            className="mt-2 w-full"
            disabled={registerMutation.isPending}
            type="submit"
            size="lg"
          >
            {registerMutation.isPending ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <ArrowRight className="size-4" />
            )}
            {registerMutation.isPending ? 'Criando conta...' : 'Continuar'}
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
            void handleSubmitVerification()
          }}
        >
          <div className="rounded-sm border border-[#6deee0]/20 bg-[#2f282e] p-4 text-sm leading-6 text-[#d4c1ce]">
            Enviamos um código de 6 dígitos para{' '}
            <strong className="text-white">{credentials.email}</strong>.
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
          <button
            className="self-start text-xs font-bold text-[#6deee0] hover:text-[#ffaaf7] disabled:opacity-50"
            disabled={resendVerificationMutation.isPending}
            onClick={() => void handleResendVerification()}
            type="button"
          >
            {resendVerificationMutation.isPending
              ? 'Reenviando...'
              : 'Reenviar código'}
          </button>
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
              disabled={verifyEmailMutation.isPending || loginMutation.isPending}
              type="submit"
              size="lg"
            >
              {verifyEmailMutation.isPending || loginMutation.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <ArrowRight className="size-4" />
              )}
              Verificar e continuar
            </Button>
          </div>
        </form>
      )
    }

    if (step === 'riot') {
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
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              className="sm:flex-1"
              onClick={() => setStep('complete')}
              type="button"
              variant="ghost"
            >
              Pular por enquanto
            </Button>
            <Button
              className="sm:flex-[2]"
              disabled={linkRiotAccountMutation.isPending}
              type="submit"
              size="lg"
            >
              {linkRiotAccountMutation.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <ExternalLink className="size-4" />
              )}
              {linkRiotAccountMutation.isPending
                ? 'Conectando...'
                : 'Conectar conta'}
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
        {linkedRiotId ? (
          <Card className="border-[#6deee0]/40 bg-[#2f282e] p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-full border border-[#6deee0] bg-gradient-to-br from-[#6deee0] via-[#640168] to-[#130c12] font-display font-extrabold text-white">
                {linkedRiotId.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-display text-lg font-bold text-white">
                    {linkedRiotId}
                  </h2>
                  <CheckCircle2 className="size-4 shrink-0 text-[#6deee0]" />
                </div>
                <Badge variant="subtle">Conta Riot conectada</Badge>
              </div>
            </div>
          </Card>
        ) : null}
        <Button
          className="w-full"
          onClick={() => {
            window.location.href = '/profile'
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
