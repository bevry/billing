// Reloop delivery through the HTTP API.
// https://reloop.sh/docs/api/mail/post-api-mail-v1send
export interface ReloopEnv {
	RELOOP_API_KEY?: string
	EMAIL_FROM?: string
	RELOOP_BASE_URL?: string
}

export interface EmailMessage {
	to: string
	subject: string
	text: string
	html?: string
	replyTo?: string
}

export function getReloopFrom(env: ReloopEnv): string {
	if (env.EMAIL_FROM) return env.EMAIL_FROM
	throw new Error('Missing EMAIL_FROM')
}

// Deliver one email. Throw with the API status when delivery fails.
export async function sendEmail(
	env: ReloopEnv,
	message: EmailMessage
): Promise<void> {
	const apiKey = env.RELOOP_API_KEY
	if (!apiKey) throw new Error('Missing RELOOP_API_KEY')
	const baseUrl = (env.RELOOP_BASE_URL || 'https://reloop.sh').replace(
		/\/$/,
		''
	)

	const payload: Record<string, unknown> = {
		from: getReloopFrom(env),
		to: message.to,
		subject: message.subject,
		text: message.text,
	}
	if (message.html) payload.html = message.html
	if (message.replyTo) payload.reply_to = message.replyTo

	const response = await fetch(`${baseUrl}/api/mail/v1/send`, {
		method: 'POST',
		headers: {
			'content-type': 'application/json',
			'x-api-key': apiKey,
			// Reloop rejects API requests without a non-empty User-Agent.
			'user-agent': 'bevry-billing/1.0 (+https://billing.bevry.me)',
		},
		body: JSON.stringify(payload),
		signal: AbortSignal.timeout(15_000),
	})
	if (!response.ok) {
		throw new Error(`Reloop ${response.status}: ${await response.text()}`)
	}
}
