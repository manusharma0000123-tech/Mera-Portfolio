import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

const SITE_TITLE = USER.displayName
const SITE_SUBTITLE = USER.bio

export function SiteFooterCad() {
  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line group-data-[layout=wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 text-sm">
            <span className="font-medium">{SITE_TITLE}</span>
            <span className="text-muted-foreground">{SITE_SUBTITLE}</span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-3">
            <Field label="Current role">{USER.jobTitle}</Field>

            <Field label="Based in">{USER.address}</Field>

            <Field label="Learning interests">
              <ul className="flex flex-col gap-1">
                <li>AI and machine learning</li>
                <li>Digital design</li>
              </ul>
            </Field>

            <Field label="Social">
              <ul className="flex flex-col gap-1">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.name}>
                    <FooterLink href={link.href}>{link.title}</FooterLink>
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Source code">
              <FooterLink href={SOURCE_CODE_GITHUB_URL}>GitHub</FooterLink>
            </Field>

            <Field label="License">
              <FooterLink href={LICENSE.url}>{LICENSE.name}</FooterLink>
            </Field>
          </dl>
        </div>
      </div>

      <SiteFooterInteractiveLogotype />

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a className="link-underline" href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 bg-background px-4 py-3">
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="flex-1 text-sm">{children}</dd>
    </div>
  )
}
