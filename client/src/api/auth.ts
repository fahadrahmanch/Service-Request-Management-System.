import { api } from './client';
import type { LoginResponse } from '../types';

type RawLoginResponse = LoginResponse | { data: LoginResponse };

export async function loginApi(
  email: string,
  password: string
): Promise<LoginResponse> {
  const { data } = await api.post<RawLoginResponse>('/auth/login', {
    email,
    password,
  });

  const payload =
    'data' in data && data.data ? data.data : (data as LoginResponse);

  if (!payload?.token || !payload?.user) {
    throw new Error('Unexpected login response from server.');
  }

  return payload;
}
