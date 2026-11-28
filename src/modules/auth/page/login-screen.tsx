import { ArrowRight, LoaderCircle, LogIn } from 'lucide-react'
import { useState } from 'react'

import { ApiError } from '#/core/api/client'
import { AuthShell } from '#/modules/auth/components/auth-shell'
import { useLogin } from '#/modules/auth/hooks/use-auth'
import { Button } from '#/shared/components/ui/button'
import { Input } from '#/shared/components/ui/input'

export function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const loginMutation = useLogin()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Informe seu e-mail e sua senha para continuar.')
      return
    }

    setError('')
    try {
      await loginMutation.mutateAsync({ email: email.trim(), password })
      window.location.href = '/profile'
    } catch (loginError) {
      setError(
        loginError instanceof ApiError
          ? loginError.message
          : 'Não foi possível entrar agora. Tente novamente.',
      )
    }
  }

  return (
    <AuthShell
      description="Acesse seu perfil competitivo e acompanhe sua posição na comunidade."
      eyebrow="Área do jogador"
      title="Bem-vindo de volta"
    >
      <form className="flex flex-col gap-5" onSubmit={(event) => void handleSubmit(event)}>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            E-mail institucional
          </span>
          <Input
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nome@edu.pucrs.br"
            type="email"
            value={email}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            Senha
          </span>
          <Input
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Sua senha"
            type="password"
            value={password}
          />
        </label>
        {error ? <p className="text-sm text-[#ff9baf]">{error}</p> : null}
        <Button
          className="mt-2 w-full"
          disabled={loginMutation.isPending}
          size="lg"
          type="submit"
        >
          {loginMutation.isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <LogIn className="size-4" />
          )}
          {loginMutation.isPending ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>
      <div className="mt-6 flex items-center justify-center gap-1 text-sm text-[#d4c1ce]">
        Ainda não tem conta?
        <a
          className="inline-flex items-center gap-1 font-bold text-[#6deee0] hover:text-[#ffaaf7]"
          href="/register"
        >
          Criar conta <ArrowRight className="size-3.5" />
        </a>
      </div>
    </AuthShell>
  )
}
