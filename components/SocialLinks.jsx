import { SOCIAL } from '../lib/social';

const ICONS = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.4 19z" />
      <path d="M9.2 8.6c.3 2.6 2.6 5 5.4 5.6l1.2-1.3-1.8-1-.9.8c-1-.4-1.9-1.3-2.3-2.3l.8-.9-1-1.8z" fill="currentColor" stroke="none" />
    </>
  ),
  x: (
    <>
      <path d="M4 4l16 16M20 4L4 20" />
    </>
  ),
  snapchat: (
    <path d="M12 3c3 0 5 2.2 5 5v2.4l1.8-.5.4 1-2.2 1.2c.6 1.6 1.9 2.9 3.5 3.3-.6 1-2 .9-2.6 1.4l-.4 1.4c-1.2-.2-2.4.1-3.5 1-.8.6-1.4.8-2 .8s-1.2-.2-2-.8c-1.1-.9-2.3-1.2-3.5-1l-.4-1.4c-.6-.5-2-.4-2.6-1.4 1.6-.4 2.9-1.7 3.5-3.3L4.8 11l.4-1 1.8.5V8c0-2.8 2-5 5-5z" />
  ),
  tiktok: (
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.2c0-1.6 1-2.7 2.4-2.7S16.5 11.4 16.5 13v4" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" />
    </>
  ),
  maps: (
    <>
      <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  phone: (
    <path d="M6.5 3.5l3 .5 1.3 3.8-2 1.6a12 12 0 0 0 5.8 5.8l1.6-2 3.8 1.3.5 3a2 2 0 0 1-2 2.2A16.5 16.5 0 0 1 4.3 5.5a2 2 0 0 1 2.2-2z" />
  ),
};

export default function SocialLinks({ v, size = 44 }) {
  const items = SOCIAL.filter((s) => s.url);
  return (
    <ul aria-label={v.lang === 'en' ? 'Follow and contact us' : 'تابعنا وتواصل معنا'} style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      {items.map((s) => (
        <li key={s.id}>
          <a href={s.url} target={s.url.startsWith('http') ? '_blank' : undefined} rel="noopener" aria-label={s.label} title={s.label} className="ph-soc"
            style={{ width: size, height: size, borderRadius: 999, border: `1px solid ${v.th?.line}`, color: v.th?.text, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[s.id]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
