import { AlertCircle, ExternalLink, LoaderCircle, Radio } from 'lucide-react'
import { useEffect, useState } from 'react'

import { ApiError } from '#/core/api/client'
import { useLinkRiotAccount, useMe } from '#/modules/profile/hooks/use-me'
import { ProfileScreen } from '#/modules/profile/page/profile-screen'
import { MobileNav } from '#/shared/components/navigation/mobile-nav'
import { SiteHeader } from '#/shared/components/layouts/site-header'
import { Button } from '#/shared/components/ui/button'
import { Card } from '#/shared/components/ui/card'
import { Input } from '#/shared/components/ui/input'
import { endSession, isAuthenticated } from '#/shared/services/auth-session'

function LinkRiotAccountPrompt() {
  const [gameName, setGameName] = useState('')
  const [tagLine, setTagLine] = useState('')
  const [error, setError] = useState('')
  const linkMutation = useLinkRiotAccount()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!gameName.trim() || !tagLine.trim()) {
      setError('Informe o Game Name e a Tag Line.')
      return
    }

    setError('')
    try {
      await linkMutation.mutateAsync({
        gameName: gameName.trim(),
        tagLine: tagLine.trim().replace(/^#/, ''),
        region: 'BR1',
      })
    } catch (mutationError) {
      setError(
        mutationError instanceof ApiError
          ? mutationError.message
          : 'Não foi possível vincular a conta agora.',
      )
    }
  }

  return (
    <div className="min-h-screen bg-[#181117] text-[#eddfe7]">
      <div className="tech-grid fixed inset-0" />
      <SiteHeader activePage="profile" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center gap-6 px-4 pb-24 pt-4 sm:px-8">
        <Card className="border-[#50434e] bg-[#21191f] p-6">
          <h1 className="font-display text-xl font-bold text-white">
            Vincule sua conta Riot
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#d4c1ce]">
            Para aparecer no ranking e ver suas estatísticas, conecte seu Riot
            ID. A consulta é feita no servidor e considera apenas o servidor
            BR e a fila Ranked Solo/Duo.
          </p>
          <form className="mt-5 flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-[1fr_120px]">
              <label className="flex flex-col gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
                  Game Name
                </span>
                <Input
                  autoComplete="off"
                  onChange={(event) => setGameName(event.target.value)}
                  placeholder="Yahkiin"
                  value={gameName}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
                  Tag Line
                </span>
                <Input
                  autoComplete="off"
                  onChange={(event) => setTagLine(event.target.value)}
                  placeholder="BR1"
                  value={tagLine}
                />
              </label>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
              <Radio className="size-4 text-[#6deee0]" />
              Região conectada: BR
            </div>
            {error ? (
              <div className="flex items-start gap-2 rounded-sm border border-[#c9cb86]/40 bg-[#c9cb86]/10 p-4 text-sm leading-6 text-[#e5e1b5]">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>{error}</span>
              </div>
            ) : null}
            <Button disabled={linkMutation.isPending} size="lg" type="submit">
              {linkMutation.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <ExternalLink className="size-4" />
              )}
              {linkMutation.isPending ? 'Conectando...' : 'Conectar conta'}
            </Button>
          </form>
        </Card>
      </main>
      <MobileNav activePage="profile" />
    </div>
  )
}

export function MyProfileScreen() {
  const meQuery = useMe()

  // O backend responde 401/403 quando o token expira; outras falhas (rede, 5xx)
  // não devem encerrar a sessão.
  const sessionExpired =
    meQuery.error instanceof ApiError &&
    (meQuery.error.status === 401 || meQuery.error.status === 403)

  useEffect(() => {
    if (sessionExpired) endSession()
    if (sessionExpired || !isAuthenticated()) {
      window.location.href = '/login'
    }
  }, [sessionExpired])

  if (meQuery.isPending || sessionExpired) {
    return (
      <div className="min-h-screen bg-[#181117] text-[#eddfe7]">
        <SiteHeader activePage="profile" />
      </div>
    )
  }

  if (meQuery.isError) {
    return (
      <div className="min-h-screen bg-[#181117] text-[#eddfe7]">
        <SiteHeader activePage="profile" />
        <main className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-16 text-center">
          <p className="text-sm text-[#d4c1ce]">
            Não foi possível carregar sua conta agora.
          </p>
          <Button onClick={() => void meQuery.refetch()} variant="outline">
            Tentar novamente
          </Button>
        </main>
        <MobileNav activePage="profile" />
      </div>
    )
  }

  if (!meQuery.data.riotAccount) {
    return <LinkRiotAccountPrompt />
  }

  return <ProfileScreen playerId={meQuery.data.id} />
}
