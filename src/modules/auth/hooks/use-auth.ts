import { useMutation } from '@tanstack/react-query'

import { login, register, resendVerification, verifyEmail } from '#/core/api/endpoints'
import { startSession } from '#/shared/services/auth-session'

export function useRegister() {
  return useMutation({ mutationFn: register })
}

export function useVerifyEmail() {
  return useMutation({ mutationFn: verifyEmail })
}

export function useResendVerification() {
  return useMutation({ mutationFn: resendVerification })
}

export function useLogin() {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => startSession(data.token),
  })
}
