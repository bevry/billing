import type { ReloopEnv } from 'lib/reloop'
import type { TurnstileEnv } from 'lib/turnstile'

export interface RateLimitBinding {
	limit(options: { key: string }): Promise<{ success: boolean }>
}

export interface Env extends ReloopEnv, TurnstileEnv {
	SESSION_ENCRYPTION_KEY: string
	PUBLIC_ORIGIN?: string
	ASSETS: Fetcher
	LOGIN_IP_RATE_LIMITER?: RateLimitBinding
	LOGIN_EMAIL_RATE_LIMITER?: RateLimitBinding
	VERIFY_IP_RATE_LIMITER?: RateLimitBinding
}
