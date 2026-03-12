import Cookies from 'js-cookie';

const ACCESS_TOKEN_KEY = 'transly_access_token';
const REFRESH_TOKEN_KEY = 'transly_refresh_token';

const COOKIE_OPTIONS = {
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  expires: 7,
};

export function getAuthToken(): string | undefined {
  // Prefer memory / cookie over localStorage for security
  return Cookies.get(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | undefined {
  return Cookies.get(REFRESH_TOKEN_KEY);
}

export function setTokens(accessToken: string, refreshToken?: string): void {
  Cookies.set(ACCESS_TOKEN_KEY, accessToken, {
    ...COOKIE_OPTIONS,
    // Access token expires in 15 minutes (but we store for 1 day as reminder)
    expires: 1,
  });

  if (refreshToken) {
    Cookies.set(REFRESH_TOKEN_KEY, refreshToken, {
      ...COOKIE_OPTIONS,
      expires: 30,
    });
  }
}

export function clearTokens(): void {
  Cookies.remove(ACCESS_TOKEN_KEY);
  Cookies.remove(REFRESH_TOKEN_KEY);
}

export function isTokenExpired(token: string): boolean {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return true;
    const payload = JSON.parse(atob(parts[1]));
    if (!payload.exp) return false;
    // Add 30-second buffer before expiry
    return Date.now() >= (payload.exp - 30) * 1000;
  } catch {
    return true;
  }
}

export function decodeTokenPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    return JSON.parse(atob(parts[1]));
  } catch {
    return null;
  }
}
