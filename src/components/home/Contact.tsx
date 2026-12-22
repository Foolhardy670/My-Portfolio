import { contact } from '../../content/site.ts'
import { Container } from '../layout/Container.tsx'
import { Button } from '../ui/Button.tsx'
import { ArrowUpRightIcon, DownloadIcon } from '../ui/icons.tsx'
import { SectionLabel } from '../ui/SectionLabel.tsx'
import { TextLink } from '../ui/TextLink.tsx'
import styles from './Contact.module.css'

/** (04) Contact: the closing line, the email link, profile links and the résumé. */
export function Contact() {
  const { title, email, resume } = contact

  return (
    <section id="contact" className={styles.contact}>
      <Container>
        <SectionLabel {...contact.label} />
        <h2 className={styles.title}>
          {title.lead}
          <span className={styles.accent}>{title.accent}</span>
        </h2>

        <div className={styles.row}>
          <TextLink size="display" href={email.href}>
            {email.label}
            <ArrowUpRightIcon size={28} strokeWidth={1.8} />
          </TextLink>

          <div className={styles.links}>
            {contact.profiles.map((profile) => (
              <Button key={profile.label} variant="ghost" href={profile.href} external>
                {profile.label}
                <ArrowUpRightIcon size={14} />
              </Button>
            ))}
            <Button variant="primary" href={resume.href} external>
              {resume.label}
              <DownloadIcon size={15} strokeWidth={2.2} />
            </Button>
          </div>
        </div>

        <p className={styles.availability}>{contact.availability}</p>
      </Container>
    </section>
  )
}
