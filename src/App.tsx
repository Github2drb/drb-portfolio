import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRightIcon, AwardIcon, GraduationCapIcon, MapPinIcon, BadgeCheckIcon, ImageIcon, XIcon } from 'lucide-react'

import Elias from '@/components/ui/elias-author-hero'
import { cn } from '@/lib/utils'
import {
  ABOUT,
  AWARDS,
  CERTIFICATIONS,
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  INTRO,
  LEARNINGS,
  PERSON,
  PORTRAIT,
  PRINCIPLES,
  PROJECTS,
  SKILLS,
  SOCIAL_LINKS,
  STATS
} from '@/content'
import { PORTRAIT_PLACEHOLDER } from '@/portrait-placeholder'
import { CERTIFICATE_IMAGES } from '@/certificates'

// The review build shows what is still to be filled in; the build you upload hides it
const SHOW_TODO = import.meta.env.VITE_SHOW_PLACEHOLDERS === '1'

// A preview photographed right after load gets the settled hero (no splash, no entrance)
const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

/* ------------------------------ Shared parts ------------------------------ */

const Section = ({ id, index, label, title, children, className }: {
  id: string
  index: string
  label: string
  title: ReactNode
  children: ReactNode
  className?: string
}) => (
  <section id={id} className={cn('scroll-mt-6 border-t border-line', className)}>
    <div className='mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28'>
      <div className='grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16'>
        <header className='self-start lg:sticky lg:top-10'>
          <p className='font-mono text-[12px] tracking-wide text-muted uppercase'>
            <span className='text-accent'>{index}</span> / {label}
          </p>
          <h2 className='mt-4 font-display text-[clamp(40px,6vw,84px)] leading-[0.9] font-black tracking-[-0.045em] text-ink uppercase'>
            {title}
          </h2>
        </header>
        <div>{children}</div>
      </div>
    </div>
  </section>
)

const Todo = ({ children }: { children: ReactNode }) => (
  <div className='rounded-2xl border-2 border-dashed border-accent/60 bg-accent/5 p-5 font-mono text-[13px] leading-relaxed text-ink'>
    <span className='mr-2 rounded-full bg-accent px-2 py-0.5 text-[11px] text-page uppercase'>To add</span>
    {children}
  </div>
)

const Pill = ({ children }: { children: ReactNode }) => (
  <span className='inline-flex items-center rounded-full border border-line bg-page px-3 py-1 text-[13px] text-ink'>
    {children}
  </span>
)

const OutLink = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    target='_blank'
    rel='noreferrer'
    className='group inline-flex min-h-12 items-center gap-3 rounded-full border border-ink py-2 pr-2 pl-5 text-[15px] font-medium text-ink transition-colors hover:bg-ink hover:text-page'
  >
    {label}
    <span className='grid size-9 place-items-center rounded-full bg-accent text-page transition-transform group-hover:rotate-45'>
      <ArrowUpRightIcon className='size-4' strokeWidth={2} />
    </span>
  </a>
)

/* ------------------------------ Sections ------------------------------ */

const About = () => (
  <Section id='about' index='01' label='About' title={<>Who<br />I am</>}>
    <div className='max-w-3xl space-y-5 text-[clamp(17px,1.5vw,20px)] leading-relaxed font-light text-ink'>
      {ABOUT.map(paragraph => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </div>

    <dl className='mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4'>
      {STATS.map(stat => (
        <div key={stat.label} className='bg-page p-5 lg:p-6'>
          <dt className='sr-only'>{stat.label}</dt>
          <dd>
            <span className='block font-display text-[clamp(36px,4vw,56px)] leading-none font-black tracking-[-0.04em] text-accent'>
              {stat.value}
            </span>
            <span className='mt-2 block font-mono text-[12px] text-ink uppercase'>{stat.unit}</span>
            <span className='mt-1 block text-[14px] leading-snug text-muted'>{stat.label}</span>
          </dd>
        </div>
      ))}
    </dl>

    <p className='mt-8 inline-flex items-center gap-2 text-[15px] text-muted'>
      <MapPinIcon className='size-4 text-accent' /> {PERSON.location}
    </p>
  </Section>
)

const Experience = () => {
  const [expanded, setExpanded] = useState< string | null >(EXPERIENCE[0].company)

  return (
    <Section id='experience' index='02' label='Experience' title={<>Work<br />history</>}>
      <ol className='relative border-l border-line'>
        {EXPERIENCE.map(job => {
          const open = expanded === job.company
          const points = open ? job.points : job.points.slice(0, 3)

          return (
            <li key={job.company} className='relative pb-14 pl-8 last:pb-0 lg:pl-12'>
              <span aria-hidden className='absolute top-2 -left-[7px] size-3.5 rounded-full border-2 border-page bg-accent' />
              <p className='font-mono text-[12px] text-muted uppercase'>
                {job.period} · {job.place}
              </p>
              <h3 className='mt-2 text-[clamp(22px,2.2vw,30px)] leading-tight font-semibold text-ink'>{job.role}</h3>
              <p className='text-[17px] text-accent'>{job.company}</p>
              <ul className='mt-5 space-y-3'>
                {points.map(point => (
                  <li key={point.slice(0, 32)} className='flex gap-3 text-[16px] leading-relaxed text-ink/85'>
                    <span aria-hidden className='mt-[11px] h-px w-4 shrink-0 bg-accent' />
                    {point}
                  </li>
                ))}
              </ul>
              {job.points.length > 3 && (
                <button
                  type='button'
                  onClick={() => setExpanded(open ? null : job.company)}
                  className='mt-4 min-h-10 font-mono text-[12px] text-ink uppercase underline decoration-accent underline-offset-4 hover:text-accent'
                  aria-expanded={open}
                >
                  {open ? 'Show less' : `Show all ${job.points.length} highlights`}
                </button>
              )}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

const Projects = () => (
  <Section id='projects' index='03' label='Projects' title={<>Selected<br />projects</>}>
    <ul className='grid gap-4 sm:grid-cols-2'>
      {PROJECTS.map(project => (
        <li
          key={project.name}
          className='group flex flex-col rounded-2xl border border-line bg-paper/60 p-6 transition-colors hover:border-ink'
        >
          <p className='font-mono text-[12px] text-muted uppercase'>{project.where}</p>
          <h3 className='mt-2 text-[21px] leading-tight font-semibold text-ink'>{project.name}</h3>
          <p className='mt-3 text-[17px] font-medium text-accent'>{project.result}</p>
          <p className='mt-2 text-[15px] leading-relaxed text-muted'>{project.detail}</p>
          <div className='mt-auto flex flex-wrap gap-2 pt-5'>
            {project.tags.map(tag => (
              <Pill key={tag}>{tag}</Pill>
            ))}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

const Skills = () => (
  <Section id='skills' index='04' label='Skills' title={<>Tools of<br />the trade</>}>
    <div className='grid gap-x-10 gap-y-9 md:grid-cols-2'>
      {SKILLS.map(skill => (
        <div key={skill.group}>
          <h3 className='font-mono text-[12px] text-ink uppercase'>
            <span className='text-accent'>/</span> {skill.group}
          </h3>
          <div className='mt-3 flex flex-wrap gap-2'>
            {skill.items.map(item => (
              <Pill key={item}>{item}</Pill>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
)

const CredentialList = ({ icon, heading, items }: {
  icon: ReactNode
  heading: string
  items: { title: string; sub: string; date: string }[]
}) => (
  <div>
    <h3 className='flex items-center gap-2 font-mono text-[12px] text-ink uppercase'>
      {icon} {heading}
    </h3>
    <ul className='mt-4 divide-y divide-line border-y border-line'>
      {items.map(item => (
        <li key={item.title} className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4'>
          <div>
            <p className='text-[18px] font-semibold text-ink'>{item.title}</p>
            <p className='text-[15px] text-muted'>{item.sub}</p>
          </div>
          <p className='font-mono text-[12px] text-muted uppercase'>{item.date}</p>
        </li>
      ))}
    </ul>
  </div>
)


/** Certificate images from the certificates folder, as a grid; a click opens one full size */
const CertificateGallery = () => {
  const [open, setOpen] = useState< number | null >(null)
  const dialogRef = useRef< HTMLDialogElement >(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open !== null && !dialog.open) dialog.showModal()
    if (open === null && dialog.open) dialog.close()
  }, [open])

  if (CERTIFICATE_IMAGES.length === 0) return null

  const shown = open !== null ? CERTIFICATE_IMAGES[open] : null

  return (
    <div>
      <h3 className='flex items-center gap-2 font-mono text-[12px] text-ink uppercase'>
        <ImageIcon className='size-4 text-accent' /> Certificate images
      </h3>
      <ul className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3'>
        {CERTIFICATE_IMAGES.map((image, index) => (
          <li key={image.src}>
            <button
              type='button'
              onClick={() => setOpen(index)}
              className='group block w-full overflow-hidden rounded-xl border border-line bg-paper/60 text-left transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-accent'
            >
              <span className='block aspect-[4/3] overflow-hidden bg-page'>
                <img
                  src={image.src}
                  alt={image.caption}
                  loading='lazy'
                  decoding='async'
                  className='size-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]'
                />
              </span>
              <span className='block px-3 py-2.5 text-[14px] leading-snug text-ink'>{image.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={event => {
          if (event.target === event.currentTarget) setOpen(null)
        }}
        className='m-auto max-h-[92vh] w-[min(1100px,94vw)] rounded-2xl bg-page p-0 text-ink backdrop:bg-ink/80'
      >
        {shown && (
          <figure className='relative flex flex-col'>
            <button
              type='button'
              onClick={() => setOpen(null)}
              aria-label='Close'
              className='absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-ink text-page hover:bg-accent'
            >
              <XIcon className='size-5' />
            </button>
            <img src={shown.src} alt={shown.caption} className='max-h-[80vh] w-full object-contain p-4' />
            <figcaption className='border-t border-line px-5 py-3 text-[15px]'>{shown.caption}</figcaption>
          </figure>
        )}
      </dialog>
    </div>
  )
}

/** Hands-on learning entries, each with an optional short video or photos */
const Learnings = () => (
  <div>
    <h3 className='font-mono text-[12px] text-ink uppercase'>
      <span className='text-accent'>/</span> Hands-on learning
    </h3>
    <div className='mt-4 space-y-5'>
      {LEARNINGS.map(item => (
        <article key={item.title} className='overflow-hidden rounded-2xl border border-line bg-paper/60'>
          {item.video && (
            <video
              className='block aspect-video w-full bg-ink'
              src={item.video.src}
              poster={item.video.poster}
              aria-label={item.video.label}
              controls
              muted
              loop
              playsInline
              preload='none'
            />
          )}
          {item.photos && (
            <div className='grid items-center gap-4 border-b border-line bg-white p-6 sm:grid-cols-2'>
              {item.photos.images.map(image => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading='lazy'
                  decoding='async'
                  className='mx-auto'
                />
              ))}
            </div>
          )}
          <div className='p-6'>
            {(item.video ?? item.photos) && (
              <p className='mb-3 font-mono text-[12px] text-muted uppercase'>{(item.video ?? item.photos)?.caption}</p>
            )}
            <h4 className='text-[clamp(22px,2.2vw,30px)] leading-tight font-semibold text-ink'>{item.title}</h4>
            <p className='mt-3 text-[16px] leading-relaxed text-ink/85'>{item.summary}</p>
            <div className='mt-8 grid gap-x-10 gap-y-9 md:grid-cols-2'>
              {item.lists.map(list => (
                <div key={list.heading}>
                  <h5 className='font-mono text-[12px] text-ink uppercase'>{list.heading}</h5>
                  <ul className='mt-3 space-y-3'>
                    {list.points.map(point => (
                      <li key={point} className='flex gap-3 text-[15px] leading-relaxed text-ink/85'>
                        <span aria-hidden className='mt-[11px] h-px w-4 shrink-0 bg-accent' />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className='mt-8 flex flex-wrap gap-2'>
              {item.tags.map(tag => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
            {item.source && (
              <p className='mt-5 text-[13px] text-muted'>
                Product details:{' '}
                <a
                  href={item.source.href}
                  target='_blank'
                  rel='noreferrer'
                  className='text-ink underline decoration-accent underline-offset-4 hover:text-accent'
                >
                  {item.source.label}
                </a>
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  </div>
)

const Credentials = () => (
  <Section id='credentials' index='05' label='Credentials' title={<>Learning<br />&amp; awards</>}>
    <div className='space-y-12'>
      <Learnings />

      <CredentialList
        icon={<BadgeCheckIcon className='size-4 text-accent' />}
        heading='Certifications'
        items={CERTIFICATIONS.map(c => ({ title: c.name, sub: c.issuer, date: c.date }))}
      />

      <CertificateGallery />

      {AWARDS.length > 0 ? (
        <CredentialList
          icon={<AwardIcon className='size-4 text-accent' />}
          heading='Awards & recognition'
          items={AWARDS.map(a => ({ title: a.name, sub: a.from, date: a.year }))}
        />
      ) : (
        SHOW_TODO && (
          <div>
            <h3 className='flex items-center gap-2 font-mono text-[12px] text-ink uppercase'>
              <AwardIcon className='size-4 text-accent' /> Awards & recognition
            </h3>
            <div className='mt-4'>
              <Todo>Your awards and recognitions go here: name, who gave it, and the year. This box is hidden on the live site until you add them.</Todo>
            </div>
          </div>
        )
      )}

      <CredentialList
        icon={<GraduationCapIcon className='size-4 text-accent' />}
        heading='Education'
        items={EDUCATION.map(e => ({ title: e.name, sub: e.school, date: e.date }))}
      />
    </div>
  </Section>
)

const Contact = () => {
  const hasDirect = Boolean(CONTACT.email || CONTACT.phone)

  return (
    <section id='contact' className='scroll-mt-6 bg-ink text-page'>
      <div className='mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28'>
        <p className='font-mono text-[12px] tracking-wide text-page/60 uppercase'>
          <span className='text-accent'>06</span> / Contact
        </p>
        <h2 className='mt-4 font-display text-[clamp(48px,9vw,148px)] leading-[0.86] font-black tracking-[-0.05em] uppercase'>
          Let&apos;s talk
          <br />
          <span className='text-accent'>automation.</span>
        </h2>
        <p className='mt-8 max-w-2xl text-[clamp(17px,1.5vw,20px)] leading-relaxed font-light text-page/80'>
          Recruiters, hiring teams and fellow controls engineers are welcome to get in touch by email, phone or
          LinkedIn.
        </p>

        <div className='mt-10 flex flex-wrap gap-3 [&_a]:border-page [&_a]:text-page [&_a:hover]:bg-page [&_a:hover]:text-ink'>
          {SOCIAL_LINKS.map(link => (
            <OutLink key={link.label} href={link.href} label={link.label} />
          ))}
          {CONTACT.email && <OutLink href={`mailto:${CONTACT.email}`} label={CONTACT.email} />}
          {CONTACT.phone && <OutLink href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`} label={CONTACT.phone} />}
        </div>

        {!hasDirect && SHOW_TODO && (
          <div className='mt-8 max-w-2xl [&>div]:bg-page/5 [&>div]:text-page'>
            <Todo>Email and phone stay off the site until you say they can go public. This box is hidden on the live site.</Todo>
          </div>
        )}

        <footer className='mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-page/15 pt-6 font-mono text-[12px] text-page/50 uppercase'>
          <span>
            {PERSON.fullName} · {PERSON.location}
          </span>
          <a href='#top' className='hover:text-accent'>
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  )
}

/* ------------------------------ Page ------------------------------ */

export default function App() {
  const [capture] = useState(isCapture)
  const portrait = PORTRAIT ?? (SHOW_TODO ? PORTRAIT_PLACEHOLDER : undefined)

  return (
    <>
      <Elias
        reducedMotion={capture ? true : undefined}
        brand={{ name: 'DRB', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'About', href: '#about' }
          ],
          right: [
            { label: 'Experience', href: '#experience' },
            { label: 'Projects', href: '#projects' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'Now', detail: PERSON.now }}
        name={{ first: PERSON.first, last: PERSON.last }}
        intro={INTRO}
        portrait={portrait ?? undefined}
        books={FEATURED_PROJECTS}
        bookCard={{ href: '#projects', open: 'Open', close: 'Close and show the next project', folio: '1' }}
        letter={PRINCIPLES}
        socialLinks={SOCIAL_LINKS}
      />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Credentials />
      <Contact />
    </>
  )
}
