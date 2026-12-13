import githubIconDark from '../../assets/logos/github.svg'
import githubIconLight from '../../assets/logos/github-light.svg'
import instagramIcon from '../../assets/logos/instagram.svg'
import whatsappIconDark from '../../assets/logos/whatsapp.svg'
import whatsappIconLight from '../../assets/logos/whatsapp-light.svg'
import type { SiteConfig } from '../../lib/types'

export function whatsappLink(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/${digits}`
}

export function SocialLinks({
  config,
  variant = 'dark',
  className = '',
}: {
  config: SiteConfig | null
  variant?: 'dark' | 'light'
  className?: string
}) {
  if (!config) return null

  const githubIcon = variant === 'light' ? githubIconLight : githubIconDark
  const whatsappIcon = variant === 'light' ? whatsappIconLight : whatsappIconDark
  const ringClass =
    variant === 'light'
      ? 'border-bone-100/25 hover:border-gold-500'
      : 'border-navy-800/15 hover:border-gold-500'

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {config.github_url && (
        <a
          href={config.github_url}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] ${ringClass}`}
        >
          <img src={githubIcon} alt="" aria-hidden="true" className="h-5 w-5" />
        </a>
      )}
      {config.contact_phone && (
        <a
          href={whatsappLink(config.contact_phone)}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] ${ringClass}`}
        >
          <img src={whatsappIcon} alt="" aria-hidden="true" className="h-5 w-5" />
        </a>
      )}
      {config.instagram_url && (
        <a
          href={config.instagram_url}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] ${ringClass}`}
        >
          <img src={instagramIcon} alt="" aria-hidden="true" className="h-5 w-5" />
        </a>
      )}
    </div>
  )
}
