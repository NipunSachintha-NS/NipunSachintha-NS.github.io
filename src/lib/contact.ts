export type ContactMessage = {
  name: string
  email: string
  subject: string
  message: string
}

/** POST the message as JSON to a form backend such as Formspree. */
export async function sendToEndpoint(endpoint: string, data: ContactMessage) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...data,
      _subject: data.subject || `Portfolio enquiry from ${data.name}`,
    }),
  })
  if (!response.ok) {
    throw new Error(`Form endpoint responded with ${response.status}`)
  }
}

/** Fallback when no form backend is configured: a pre-filled mailto link. */
export function buildMailto(to: string, data: ContactMessage) {
  const subject = data.subject || `Portfolio enquiry from ${data.name}`
  const body = `${data.message}\n\n— ${data.name} (${data.email})`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateMessage(data: ContactMessage) {
  const errors: Partial<Record<keyof ContactMessage, string>> = {}
  if (data.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'Please enter a valid email address.'
  if (data.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.'
  return errors
}
