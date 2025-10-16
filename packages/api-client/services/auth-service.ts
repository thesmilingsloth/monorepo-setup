import { BaseService } from "@bloombudget/api-client/core/base-service";
import type {
  LoginRequest,
  LoginResponse,
  ProfileResponse,
} from "@bloombudget/definitions/types/auth";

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
