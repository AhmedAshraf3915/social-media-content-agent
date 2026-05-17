const WEBHOOK_URL = process.env.REACT_APP_N8N_WEBHOOK || 'http://localhost:5678/webhook/webhook-social-media'

export async function generatePosts({ topic, tone = 'professional', platforms = 'linkedin,instagram' } = {}) {
	const res = await fetch(WEBHOOK_URL, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ topic, tone, platforms })
	})
	if (!res.ok) {
		const txt = await res.text()
		throw new Error(`n8n webhook error: ${res.status} ${txt}`)
	}
	// n8n responds with the data produced by the Respond to Webhook node
	const data = await res.json()
	return data
}

export default { generatePosts }
