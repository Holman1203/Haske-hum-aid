import type { Metadata } from 'next';
import Link from 'next/link';
import { HeartHandshake, Home, Scale, ShieldCheck, Target, Sunrise, User } from 'lucide-react';
import RevealObserver from '@/components/ui/RevealObserver';
import { team } from '@/data/team';

const GRAIN = 'var(--grain)';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Haske Humanitarian Aid Initiative (HHAI) is a government-registered, woman-led and youth-driven national NGO founded in 2022 — born from a conviction that no one should face crisis without dignity.',
};

const values = [
  { Icon: HeartHandshake, title: 'Human Dignity', desc: 'Every person we serve is met with respect, care and confidentiality.' },
  { Icon: Home, title: 'Community-Led', desc: 'Solutions are built with communities, not imposed upon them.' },
  { Icon: Scale, title: 'Equity & Inclusion', desc: 'We prioritize women, youth and people with disabilities.' },
  { Icon: ShieldCheck, title: 'Accountability', desc: 'Transparent, measurable impact for the people and donors we serve.' },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <RevealObserver />

      <section id="who-we-are" style={{ padding: 'clamp(36px,4.5vw,52px) clamp(18px,5vw,64px) clamp(32px,4vw,48px)', background: '#fff', scrollMarginTop: 90 }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '.2em',
              textTransform: 'uppercase',
              color: '#9966CC',
              marginBottom: 14,
            }}
          >
            About us
          </div>
          <h1 style={{ fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 800, letterSpacing: '-.03em', maxWidth: '18ch' }}>
            A woman-led movement for human dignity.
          </h1>
          <p style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: '#4a4258', maxWidth: 640, marginTop: 18, lineHeight: 1.6 }}>
            Haske Humanitarian Aid Initiative (HHAI) is a government-registered, woman-led and youth-driven national NGO
            founded in 2022 — born from a conviction that no one should face crisis without dignity.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: 'clamp(32px,4vw,56px) clamp(18px,5vw,64px)' }}>
        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
            gap: 20,
          }}
        >
          <div data-reveal style={{ borderRadius: 18, padding: 28, background: '#fff', border: '1px solid rgba(28,22,38,.09)' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: '#F4EEFB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              <Target size={21} color="#4B2E83" strokeWidth={1.8} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 9 }}>Our mission</h3>
            <p style={{ fontSize: 14.5, color: '#6b6478', lineHeight: 1.6 }}>
              To save lives and alleviate the suffering of the most vulnerable — children, young people, women and people
              with disabilities — and to uphold human dignity during and after man-made crises and natural disasters.
            </p>
          </div>
          <div
            data-reveal
            style={{
              borderRadius: 18,
              padding: 28,
              background: 'linear-gradient(160deg,#9966CC,#4B2E83)',
              color: '#fff',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', inset: 0, backgroundImage: GRAIN, mixBlendMode: 'overlay', opacity: 0.35 }} />
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <Sunrise size={21} color="#fff" strokeWidth={1.8} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 9, color: '#fff' }}>Our vision</h3>
              <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,.85)', lineHeight: 1.6 }}>
                Resilient, self-reliant communities where every person — regardless of gender, age or ability — lives
                free from violence and with equal opportunity to thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" style={{ padding: 'clamp(32px,4vw,64px) clamp(18px,5vw,64px)', scrollMarginTop: 90 }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <h2 data-reveal style={{ fontSize: 'clamp(22px,2.6vw,30px)', fontWeight: 800, marginBottom: 28 }}>
            What we stand for
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 18 }}>
            {values.map((v) => (
              <div
                key={v.title}
                data-reveal
                style={{ borderRadius: 16, padding: 22, background: '#fff', border: '1px solid rgba(28,22,38,.09)' }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 11,
                    background: '#F4EEFB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  <v.Icon size={19} color="#4B2E83" strokeWidth={1.8} />
                </div>
                <h4 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 7 }}>{v.title}</h4>
                <p style={{ fontSize: 13.5, color: '#6b6478', lineHeight: 1.55 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ padding: 'clamp(36px,4.5vw,64px) clamp(18px,5vw,64px)', background: '#fff', scrollMarginTop: 90 }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div data-reveal style={{ marginBottom: 28 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '.2em',
                textTransform: 'uppercase',
                color: '#9966CC',
                marginBottom: 10,
              }}
            >
              Our people
            </div>
            <h2 style={{ fontSize: 'clamp(22px,2.6vw,30px)', fontWeight: 800 }}>Led by women. Powered by youth.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20 }}>
            {team.map((t) => (
              <Link
                key={t.slug}
                href={`/team/${t.slug}`}
                data-reveal
                className="lift"
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 18,
                  borderRadius: 16,
                  border: '1px solid rgba(28,22,38,.09)',
                  background: '#fff',
                }}
              >
                <div
                  style={{
                    flex: '0 0 auto',
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'linear-gradient(150deg,#9966CC,#4B2E83)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <User size={24} color="rgba(255,255,255,.9)" strokeWidth={1.6} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15.5 }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: '#9966CC', fontWeight: 600 }}>{t.role}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
