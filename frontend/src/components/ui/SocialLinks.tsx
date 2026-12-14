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
  variant?: 'dark' | 'light' | 'footer'
  className?: string
}) {
  if (!config) return null

  const githubIcon = variant === 'dark' ? githubIconDark : githubIconLight
  const whatsappIcon = variant === 'dark' ? whatsappIconDark : whatsappIconLight

  if (variant === 'footer') {
    const items = [
      config.github_url && { href: config.github_url, label: 'GitHub', icon: githubIcon },
      config.contact_phone && {
        href: whatsappLink(config.contact_phone),
        label: 'WhatsApp',
        icon: whatsappIcon,
      },
      config.instagram_url && { href: config.instagram_url, label: 'Instagram', icon: instagramIcon },
    ].filter((item): item is { href: string; label: string; icon: string } => Boolean(item))

    return (
      <div className={`flex items-center gap-1 ${className}`}>
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            className="flex h-9 w-9 items-center justify-center rounded-full opacity-60 transition-all duration-200 ease-[var(--ease-soft)] hover:bg-white/5 hover:opacity-100"
          >
            <img src={item.icon} alt="" aria-hidden="true" className="h-4 w-4" />
          </a>
        ))}
      </div>
    )
  }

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
