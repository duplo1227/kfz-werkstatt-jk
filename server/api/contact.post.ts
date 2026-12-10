import nodemailer from 'nodemailer'

interface ContactBody {
  name?: unknown
  telefon?: unknown
  email?: unknown
  fahrzeug?: unknown
  kennzeichen?: unknown
  wunschtermin?: unknown
  anliegen?: unknown
  datenschutz?: unknown
  website?: unknown // honeypot
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ')

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event).catch(() => null)
  if (!body || typeof body !== 'object') {
    throw createError({ statusCode: 400, message: 'Ungültige Anfrage.' })
  }

  // Honeypot filled → silently pretend success so bots learn nothing.
  if (str(body.website, 200)) return { ok: true }

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (isRateLimited(ip)) {
    throw createError({
      statusCode: 429,
      message: 'Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es später erneut oder rufen Sie uns an: 040 89 72 85 99.',
    })
  }

  const data = {
    name: oneLine(str(body.name, 100)),
    telefon: oneLine(str(body.telefon, 40)),
    email: oneLine(str(body.email, 200)),
    fahrzeug: oneLine(str(body.fahrzeug, 150)),
    kennzeichen: oneLine(str(body.kennzeichen, 20)),
    wunschtermin: oneLine(str(body.wunschtermin, 100)),
    anliegen: str(body.anliegen, 3000),
  }

  const errors: string[] = []
  if (data.name.length < 2) errors.push('Name')
  if (!/^[+()\d\s/-]{6,40}$/.test(data.telefon)) errors.push('Telefon')
  if (data.anliegen.length < 3) errors.push('Was soll gemacht werden?')
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('E-Mail')
  if (body.datenschutz !== true) errors.push('Zustimmung zur Datenschutzerklärung')
  if (errors.length) {
    throw createError({
      statusCode: 422,
      message: `Bitte prüfen Sie folgende Angaben: ${errors.join(', ')}.`,
    })
  }

  const config = useRuntimeConfig(event)
  if (!config.smtpHost || !config.mailTo || !config.mailFrom) {
    console.error('[contact] SMTP is not configured (NUXT_SMTP_HOST / NUXT_MAIL_TO / NUXT_MAIL_FROM).')
    throw createError({
      statusCode: 500,
      message: 'Das Formular ist derzeit nicht erreichbar. Bitte rufen Sie uns an: 040 89 72 85 99.',
    })
  }

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: Number(config.smtpPort) || 587,
    secure: String(config.smtpSecure) === 'true',
    auth: config.smtpUser ? { user: config.smtpUser, pass: config.smtpPass } : undefined,
  })

  const lines = [
    'Neue Terminanfrage über die Website',
    '',
    `Name:          ${data.name}`,
    `Telefon:       ${data.telefon}`,
    `E-Mail:        ${data.email || '–'}`,
    `Fahrzeug:      ${data.fahrzeug || '–'}`,
    `Kennzeichen:   ${data.kennzeichen || '–'}`,
    `Wunschtermin:  ${data.wunschtermin || '–'}`,
    '',
    'Was soll gemacht werden?',
    data.anliegen,
    '',
    '— Datenschutz-Einwilligung erteilt.',
  ]

  try {
    await transporter.sendMail({
      from: config.mailFrom,
      to: config.mailTo,
      replyTo: data.email || undefined,
      subject: `Terminanfrage: ${data.name}${data.fahrzeug ? ` – ${data.fahrzeug}` : ''}`,
      text: lines.join('\n'),
    })
  }
  catch (err) {
    // Log the technical error only – never the form contents.
    console.error('[contact] sendMail failed:', (err as Error).message)
    throw createError({
      statusCode: 502,
      message: 'Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an: 040 89 72 85 99.',
    })
  }

  return { ok: true }
})
