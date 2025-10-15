import type {
  LoginRequest,
  LoginResponse,
  ProfileResponse,
} from "@bloombudget/definitions/types/auth";
import { BaseService } from "@/core/base-service";

/**
 * User Auth service
 */
export class AuthService extends BaseService {
  login(payload: LoginRequest) {
    return this.client.post<LoginResponse>(
      this.buildUrl("/auth/login"),
      payload
    );
  }

  getProfile() {
    return this.client.get<ProfileResponse>(this.buildUrl("/auth/profile"));
  }
}
