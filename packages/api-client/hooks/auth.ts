import { MUTATION_KEYS } from "@bloombudget/definitions/constants/services";
import type { LoginRequest } from "@bloombudget/definitions/types/auth";
import { useMutation } from "@tanstack/react-query";
import type { AuthService } from "@/services/auth-service";

export function useLogin(service: AuthService) {
  return useMutation({
    mutationKey: [MUTATION_KEYS.AUTH.LOGIN],
    mutationFn: (payload: LoginRequest) => service.login(payload),
  });
}
