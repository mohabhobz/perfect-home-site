'use client';
// Preview of the client's new requests: extra services, render vs. reality, project journey, site strip.
import { useRef, useState } from 'react';

const M = (f) => '/media/new/' + f;

const COPY = {
  ar: {
    xs: {
      eyebrow: 'خدمات تكمّل المشروع',
      title: 'من الطريق إلى مفتاح البيت.',
      intro: 'نتولّى ما حول المبنى وما بعده: البنية التحتية، والتشطيب، والتمديدات، وأنظمة البيت الذكي.',
      items: [
        { t: 'الطرق والبنية التحتية', b: 'الحفر والردم والتسوية والسفلتة للإسكان الحكومي والتجاري والمجمّعات والكمبوندات.', img: 'p138.webp' },
        { t: 'التشطيب وتسليم المفتاح', b: 'أرضيات وواجهات وتنسيق خارجي حتى يوم الاستلام.', img: 'svc-handover.webp' },
        { t: 'التكييف والتمديدات', b: 'تكييف وكهرباء وسباكة، تمديدًا وتشغيلًا وصيانة.', img: 'svc-hvac.webp' },
        { t: 'البيت الذكي والكاميرات', b: 'أنظمة تحكّم ومراقبة وحلول ذكاء اصطناعي للأجهزة والمجمّعات السكنية.', img: 'svc-smart.webp' },
      ],
      note: 'جميع الأعمال تحت إشراف مهندسي الشركة: إنشائي، طرق، تصميم داخلي وخارجي، صيانة وتشغيل وتكييف.',
    },
    rr: {
      eyebrow: 'من الرسم إلى الواقع',
      title: 'ما رسمناه، سلّمناه.',
      intro: 'قصر سكني في الرياض: الرندر المعتمد على اليمين، والموقع بعد التسليم. اسحب لتقارن.',
      tabs: ['الساحة والنافورة', 'المسبح والأقواس'],
      render: 'التصميم', real: 'بعد التسليم',
    },
    jr: {
      eyebrow: 'رحلة مشروع',
      title: 'القصر نفسه، مرحلة بمرحلة.',
      items: [
        { t: 'الأساسات', b: 'تسليح اللبشة وصبّها.', img: 'p13.webp' },
        { t: 'الهيكل', b: 'الأعمدة والأقواس الخرسانية.', img: 'p166.webp' },
        { t: 'القباب والواجهات', b: 'البلوك والقبة وفتحات الأقواس.', img: 'p174.webp' },
        { t: 'التشطيب', b: 'البلاط والنافورة والتنسيق.', img: 'p90.webp' },
        { t: 'التسليم', b: 'القصر جاهزًا للسكن.', img: 'p79.webp' },
      ],
    },
    fs: { eyebrow: 'من الموقع', title: 'يومياتنا في المشاريع.' },
  },
  en: {
    xs: {
      eyebrow: 'Services around the build',
      title: 'From the road to the front door key.',
      intro: 'We take care of what surrounds the building and what comes after it: infrastructure, finishing, MEP and smart-home systems.',
      items: [
        { t: 'Roads & infrastructure', b: 'Excavation, backfill, grading and asphalt for government and commercial housing, compounds and gated communities.', img: 'p138.webp' },
        { t: 'Finishing & turnkey', b: 'Flooring, facades and landscaping through to handover day.', img: 'svc-handover.webp' },
        { t: 'HVAC & MEP', b: 'Air conditioning, electrical and plumbing: installation, operation and maintenance.', img: 'svc-hvac.webp' },
        { t: 'Smart home & CCTV', b: 'Control, surveillance and AI solutions for homes and residential compounds.', img: 'svc-smart.webp' },
      ],
      note: 'All work is supervised by our own engineers: structural, roads, interior and exterior design, maintenance, operation and HVAC.',
    },
    rr: {
      eyebrow: 'From drawing to reality',
      title: 'What we drew is what we delivered.',
      intro: 'A private palace in Riyadh: the approved render on one side, the site after handover on the other. Drag to compare.',
      tabs: ['Courtyard & fountain', 'Pool & arcade'],
      render: 'Design', real: 'Delivered',
    },
    jr: {
      eyebrow: 'A project, start to finish',
      title: 'The same palace, stage by stage.',
      items: [
        { t: 'Foundations', b: 'Raft reinforcement and pour.', img: 'p13.webp' },
        { t: 'Structure', b: 'Concrete columns and arches.', img: 'p166.webp' },
        { t: 'Domes & facades', b: 'Blockwork, dome and arch openings.', img: 'p174.webp' },
        { t: 'Finishing', b: 'Paving, fountain and landscape.', img: 'p90.webp' },
        { t: 'Handover', b: 'The palace, ready to live in.', img: 'p79.webp' },
      ],
    },
    fs: { eyebrow: 'On site', title: 'Days on our sites.' },
  },
};

function Head({ v, c, dark }) {
  return (
    <div className="rv" style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 64px', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'clamp(32px, 4vw, 48px)' }}>
      <div style={{ flex: '1 1 520px', minWidth: 0 }}>
        <p style={{ margin: '0 0 20px', fontSize: 14, color: dark ? '#C9A45C' : v.th?.accent }}>{c.eyebrow}</p>
        <h2 style={{ margin: 0, fontFamily: v.font?.display, fontWeight: 700, fontSize: 'clamp(34px, 3.6vw, 56px)', lineHeight: v.font?.lh }}>{c.title}</h2>
      </div>
      {c.intro ? <p style={{ flex: '0 1 440px', margin: 0, fontSize: 17, lineHeight: 1.85, color: dark ? '#B7BBC1' : v.th?.muted }}>{c.intro}</p> : null}
    </div>
  );
}

export function ExtraServices({ v }) {
  const c = COPY[v.lang === 'en' ? 'en' : 'ar'].xs;
  return (
    <section aria-label={c.eyebrow} style={{ padding: `clamp(96px, 11vw, 160px) ${v.edge} clamp(64px, 7vw, 112px)`, background: v.th?.bg }}>
      <Head v={v} c={c} />
      <div className="ph-xs">
        {c.items.map((it) => (
          <article key={it.t} className="rv" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: it.img ? v.th?.placeholder : '#0B0C0E' }}>
              {it.img ? (
                <img src={M(it.img)} alt="" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              ) : (
                <svg viewBox="0 0 120 90" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <g fill="none" stroke="#C9A45C" strokeWidth="1.2" opacity="0.9">
                    <path d="M40 52 L60 36 L80 52 V68 H40 Z" />
                    <path d="M54 68 V58 H66 V68" />
                    <circle cx="60" cy="47" r="2.2" fill="#C9A45C" />
                    <path d="M50 30 Q60 22 70 30" opacity="0.7" />
                    <path d="M45 25 Q60 13 75 25" opacity="0.45" />
                  </g>
                </svg>
              )}
            </div>
            <h3 style={{ margin: 0, fontFamily: v.font?.display, fontWeight: 700, fontSize: 21, lineHeight: 1.35 }}>{it.t}</h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.8, color: v.th?.muted }}>{it.b}</p>
          </article>
        ))}
      </div>
      <p className="rv" style={{ margin: 'clamp(36px, 4vw, 56px) 0 0', paddingTop: 24, borderTop: `1px solid ${v.th?.line}`, fontSize: 15, lineHeight: 1.8, color: v.th?.faint }}>{c.note}</p>
    </section>
  );
}

export function RenderToReal({ v }) {
  const c = COPY[v.lang === 'en' ? 'en' : 'ar'].rr;
  const pairs = [['render-court.webp', 'photo-court.webp'], ['render-pool.webp', 'photo-pool.webp']];
  const [tab, setTab] = useState(0);
  const [pos, setPos] = useState(50);
  const box = useRef(null);
  const rtl = v.dir === 'rtl';
  const move = (e) => {
    const r = box.current.getBoundingClientRect();
    let x = ((e.clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, x)));
  };
  // Render sits on the reading-start side: right in Arabic, left in English.
  const clip = rtl ? `inset(0 0 0 ${pos}%)` : `inset(0 ${100 - pos}% 0 0)`;
  const pill = { position: 'absolute', top: 16, padding: '6px 12px', borderRadius: 999, background: 'rgba(0,0,0,0.55)', color: '#EDEAE3', fontSize: 13, pointerEvents: 'none' };
  return (
    <section aria-label={c.eyebrow} style={{ padding: `clamp(96px, 11vw, 160px) ${v.edge}`, background: '#000', color: '#EDEAE3' }}>
      <Head v={v} c={c} dark />
      <div className="rv ph-tabs" role="tablist" style={{ display: 'flex', gap: 'clamp(20px, 2.6vw, 36px)', borderBottom: '1px solid rgba(237,234,227,0.14)', marginBottom: 24 }}>
        {c.tabs.map((t, i) => (
          <button key={t} type="button" role="tab" aria-selected={tab === i} onClick={() => { setTab(i); setPos(50); }} className="ph-tab"
            style={{ height: 48, padding: '0 2px', marginBottom: -1, border: 0, borderBottom: `2px solid ${tab === i ? '#C9A45C' : 'transparent'}`, background: 'transparent', color: tab === i ? '#EDEAE3' : '#8E949B', font: 'inherit', fontSize: 15, fontWeight: tab === i ? 700 : 400, cursor: 'pointer' }}>{t}</button>
        ))}
      </div>
      <div ref={box} className="rv" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }} onPointerMove={(e) => { if (e.buttons) move(e); }}
        style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', cursor: 'ew-resize', touchAction: 'pan-y', userSelect: 'none', background: '#0B0C0E' }}>
        <img src={M(pairs[tab][1])} alt={c.real} draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <img src={M(pairs[tab][0])} alt={c.render} draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', clipPath: clip }} />
        <div aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, width: 2, marginLeft: -1, background: '#EDEAE3' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: 44, height: 44, margin: '-22px 0 0 -22px', borderRadius: 999, background: '#EDEAE3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B0C0E" strokeWidth="1.8" strokeLinecap="round"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
          </div>
        </div>
        <span style={{ ...pill, insetInlineStart: 16 }}>{c.render}</span>
        <span style={{ ...pill, insetInlineEnd: 16 }}>{c.real}</span>
      </div>
    </section>
  );
}

export function Journey({ v }) {
  const c = COPY[v.lang === 'en' ? 'en' : 'ar'].jr;
  return (
    <section aria-label={c.eyebrow} style={{ padding: `clamp(96px, 11vw, 160px) 0 clamp(64px, 7vw, 112px)`, background: v.th?.surface }}>
      <div style={{ padding: `0 ${v.edge}` }}><Head v={v} c={c} /></div>
      <div className="ph-jr" style={{ paddingInline: v.edge, scrollPaddingInline: v.edge }}>
        {c.items.map((it) => (
          <figure key={it.t} className="rv" style={{ margin: 0, flex: '0 0 auto', width: 'min(78vw, 420px)', scrollSnapAlign: 'start' }}>
            <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', background: v.th?.placeholder }}>
              <img src={M(it.img)} alt={it.t} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <figcaption style={{ marginTop: 16 }}>
              <div style={{ fontFamily: v.font?.display, fontWeight: 700, fontSize: 20 }}>{it.t}</div>
              <div style={{ marginTop: 6, fontSize: 15, color: v.th?.muted }}>{it.b}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function FromSite({ v }) {
  const c = COPY[v.lang === 'en' ? 'en' : 'ar'].fs;
  const a = ['p37.webp', 'p113.webp', 'p57.webp', 'p163.webp', 'p23.webp', 'p40.webp'];
  const b = ['p47.webp', 'p173.webp', 'p81.webp', 'p86.webp', 'p138.webp', 'p133.webp'];
  const tile = (f, i) => (
    <div key={f + i} style={{ flex: '0 0 auto', width: 'clamp(200px, 20vw, 300px)', aspectRatio: '4 / 3', overflow: 'hidden', background: v.th?.placeholder }}>
      <img src={M(f)} alt="" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </div>
  );
  const reel = (n) => (
    <div key={'reel' + n} style={{ flex: '0 0 auto', width: 'clamp(200px, 20vw, 300px)', aspectRatio: '4 / 3', overflow: 'hidden', background: v.th?.placeholder }}>
      <video src={M(`reel${n}.mp4`)} poster={M(`reel${n}.jpg`)} muted playsInline autoPlay loop preload="metadata" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </div>
  );
  const row = (list, withReel, dir) => (
    <div className="ph-mq" style={{ display: 'flex', overflow: 'hidden' }}>
      <div className={'ph-mq-in ' + dir} style={{ display: 'flex', gap: 12, alignItems: 'center', paddingInlineEnd: 12 }}>
        {[...list, ...list].map((f, i) => (i === 2 && withReel ? [reel(withReel), tile(f, i)] : tile(f, i)))}
      </div>
    </div>
  );
  return (
    <section aria-label={c.eyebrow} style={{ padding: `clamp(96px, 11vw, 160px) 0`, background: v.th?.bg }}>
      <div style={{ padding: `0 ${v.edge}` }}><Head v={v} c={c} /></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {row(a, 1, 'ph-mq-a')}
        {row(b, 2, 'ph-mq-b')}
      </div>
    </section>
  );
}

const PROFILE = {
  ar: { eyebrow: 'الملف التعريفي', title: 'كل ما تحتاج معرفته عنّا، في ملف واحد.', body: 'أنشطتنا وخدماتنا، والقطاعات التي نفّذنا لها، ونماذج من أعمالنا، وبيانات التواصل.', meta: 'ملف PDF من 12 صفحة، 8 ميجابايت', dl: 'حمّل الملف التعريفي', view: 'اعرض الملف', alt: 'غلاف الملف التعريفي للمساكن المتقنة' },
  en: { eyebrow: 'Company profile', title: 'Everything about us, in one file.', body: 'Our activities and services, the sectors we build for, selected work and contact details. The profile is in Arabic.', meta: 'PDF, 12 pages, 8 MB', dl: 'Download the profile', view: 'View the file', alt: 'Perfect Home company profile cover' },
};

export function ProfileDownload({ v }) {
  const c = PROFILE[v.lang === 'en' ? 'en' : 'ar'];
  const href = '/media/profile/Perfect-Home-Company-Profile.pdf?v=1';
  return (
    <section id="profile" aria-label={c.eyebrow} style={{ padding: `clamp(80px, 9vw, 140px) ${v.edge}`, background: v.th?.surface }}>
      <div className="ph-pf">
        <div className="ph-pf-img rv">
          <img src="/media/profile/p3.webp?v=1" alt="" loading="lazy" decoding="async" className="ph-pf-back" />
          <img src="/media/profile/cover.webp?v=1" alt={c.alt} loading="lazy" decoding="async" className="ph-pf-front" />
        </div>
        <div className="rv" style={{ minWidth: 0 }}>
          <p style={{ margin: '0 0 20px', fontSize: 14, color: v.th?.accent }}>{c.eyebrow}</p>
          <h2 style={{ margin: 0, fontFamily: v.font?.display, fontWeight: 700, fontSize: 'clamp(30px, 3.2vw, 50px)', lineHeight: v.font?.lh, textWrap: 'balance' }}>{c.title}</h2>
          <p style={{ margin: '20px 0 0', fontSize: 17, lineHeight: 1.85, color: v.th?.muted, maxWidth: 520 }}>{c.body}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
            <a href={href} download="Perfect-Home-Company-Profile.pdf" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, minHeight: 48, padding: '0 22px', borderRadius: 6, background: '#C9A45C', color: '#0B0C0E', textDecoration: 'none', fontWeight: 700, fontSize: 15 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
              {c.dl}
            </a>
            <a href={href} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 48, padding: '0 22px', borderRadius: 6, border: `1px solid ${v.th?.line}`, color: v.th?.text, textDecoration: 'none', fontSize: 15 }}>{c.view}</a>
          </div>
          <p style={{ margin: '16px 0 0', fontSize: 13, color: v.th?.faint }}>{c.meta}</p>
        </div>
      </div>
    </section>
  );
}
