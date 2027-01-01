import { FormEvent, useState } from 'react'
import { ArrowIcon, BrandLogo } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/MotionPrimitives'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const WEB3FORMS_ACCESS_KEY = 'bee665be-a286-4df9-89e4-36c422c2a6d9'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [submitError, setSubmitError] = useState('')

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Veuillez renseigner votre nom (min. 2 caractères).'
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      next.email = 'Veuillez saisir une adresse email valide.'
    }
    if (!subject.trim() || subject.trim().length < 3) {
      next.subject = 'Veuillez préciser un sujet.'
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Votre message doit contenir au moins 10 caractères.'
    }
    return next
  }

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    setSubmitError('')

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error')
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          from_name: 'Portfolio Vivien Pain',
        }),
      })

      const data = (await response.json()) as { success?: boolean; message?: string }
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Une erreur est survenue lors de l'envoi.")
      }

      setStatus('success')
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch (error) {
      setStatus('error')
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Impossible d'envoyer le message pour le moment. Réessayez plus tard."
      )
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <Reveal className="contact-copy">
          <p className="eyebrow">04 · Contact</p>
          <h2>
            Discutons d’un projet
            <br />
            ou d’une alternance<span>.</span>
          </h2>
          <p>
            Vous avez un projet ambitieux, une problématique data ou une opportunité en alternance ?
            Échangeons.
          </p>
          <a className="email-link" href="mailto:vivienpain@gmail.com">
            vivienpain@gmail.com <ArrowIcon />
          </a>
          <div className="social-links">
            <a href="https://github.com/Vivien-Pain" rel="noreferrer" target="_blank">
              GitHub <ArrowIcon />
            </a>
            <a href="https://www.linkedin.com/in/vivien-pain" rel="noreferrer" target="_blank">
              LinkedIn <ArrowIcon />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="contact-form" noValidate onSubmit={submitForm}>
          <div className="form-row">
            <label>
              Nom
              <input
                aria-invalid={Boolean(errors.name)}
                name="name"
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom"
                required
                value={name}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
            <label>
              Email
              <input
                aria-invalid={Boolean(errors.email)}
                name="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@email.fr"
                required
                type="email"
                value={email}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
          </div>
          <label>
            Sujet
            <input
              aria-invalid={Boolean(errors.subject)}
              name="subject"
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Alternance, projet, échange..."
              required
              value={subject}
            />
            {errors.subject && <span className="field-error">{errors.subject}</span>}
          </label>
          <label>
            Message
            <textarea
              aria-invalid={Boolean(errors.message)}
              name="message"
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Parlez-moi de votre projet ou opportunité."
              required
              rows={5}
              value={message}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </label>
          <button className="submit-button" disabled={status === 'submitting'} type="submit">
            {status === 'submitting'
              ? 'Envoi en cours...'
              : status === 'success'
                ? 'Message envoyé'
                : 'Envoyer le message'}{' '}
            <ArrowIcon direction="right" />
          </button>
          {status === 'success' && (
            <p className="form-status" role="status">
              Merci — votre message a bien été envoyé, je vous répondrai dans les meilleurs délais.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status form-status--error" role="alert">
              {submitError || 'Merci de corriger les champs indiqués avant de renvoyer le formulaire.'}
            </p>
          )}
        </form>
        </Reveal>
      </div>
      <footer>
        <span aria-label="Vivien Pain" className="logo logo--light">
          <BrandLogo />
        </span>
        <p>© 2027 Vivien Pain</p>
        <a aria-label="Retour en haut" href="#accueil">
          <ArrowIcon direction="up" />
        </a>
      </footer>
    </section>
  )
}
