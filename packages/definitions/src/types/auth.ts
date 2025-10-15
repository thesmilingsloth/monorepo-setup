export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type ProfileResponse = {
  id: string;
  email: string;
  name: string;
};
