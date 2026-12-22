import type { Metadata } from 'next';
import { Shield, Droplets, GraduationCap, Stethoscope, Sprout, Megaphone } from 'lucide-react';
import RevealObserver from '@/components/ui/RevealObserver';

const GRAIN = 'var(--grain)';

export const metadata: Metadata = {
  title: 'What We Do',
  description:
    'From prevention to recovery — our thematic areas combine immediate humanitarian relief with long-term resilience: Protection, WASH, Education, Health, Livelihoods & Resilience, and Advocacy & Gender Equality.',
};

const programs = [
  {
    id: 'protection',
    Icon: Shield,
    iconBg: '#F4EEFB',
    iconColor: '#4B2E83',
    tag: 'Protection',
    title: 'Protection',
    long: 'We work to eradicate gender-based violence through prevention — sensitization, awareness-raising and community engagement — and through response: survivor-centered medical services, referrals, and case management that restore safety and dignity.',
    chips: ['GBV prevention', 'Medical care', 'Case management', 'Referrals'],
  },
  {
    id: 'wash',
    Icon: Droplets,
    iconBg: '#E7F3FB',
    iconColor: '#1C6FA8',
    tag: 'WASH',
    title: 'Water, Sanitation & Hygiene',
    long: 'Clean water and dignified sanitation are lifelines. We deliver WASH services, hygiene promotion and infrastructure to internally displaced persons, returnees and the communities that host them.',
    chips: ['Clean water', 'Hygiene kits', 'Latrines', 'KAP surveys'],
  },
  {
    id: 'education',
    Icon: GraduationCap,
    iconBg: '#FFF1E0',
    iconColor: '#A8681C',
    tag: 'Education',
    title: 'Education in Emergencies',
    long: 'We create safe, protective learning spaces for out-of-school, Almajiri and displaced children — keeping a generation in school and restoring routine, hope and opportunity in the middle of crisis.',
    chips: ['Safe learning spaces', 'Almajiri children', 'Back-to-school'],
  },
  {
    id: 'health',
    Icon: Stethoscope,
    iconBg: '#E7F3FB',
    iconColor: '#1C6FA8',
    tag: 'Health',
    title: 'Health & Psychosocial Support',
    long: 'We deliver primary healthcare, medical outreach, mental-health and psychosocial care, and protection referral pathways for people affected by crisis — including nutrition support for mothers and children.',
    chips: ['Primary healthcare', 'MHPSS', 'Nutrition', 'Referral pathways'],
  },
  {
    id: 'livelihoods',
    Icon: Sprout,
    iconBg: '#E9F6EE',
    iconColor: '#257D34',
    tag: 'Livelihoods',
    title: 'Livelihoods & Resilience',
    long: 'We equip IDPs, returnees and host communities with skills, cash support and capacity-building that rebuild self-reliance — turning emergency relief into lasting economic resilience.',
    chips: ['Skills training', 'Cash transfers', 'Self-reliance'],
  },
  {
    id: 'advocacy',
    Icon: Megaphone,
    iconBg: '#F4EEFB',
    iconColor: '#4B2E83',
    tag: 'Advocacy',
    title: 'Advocacy & Gender Equality',
    long: 'We campaign with stakeholders against systemic inequality and harmful practices — promoting the rights of women, girls, young people and persons with disabilities across Northern Nigeria.',
    chips: ['Campaigns', 'Gender equality', 'Inclusion', 'Rights'],
  },
];

const approach = [
  { step: '1', title: 'Prevent', desc: 'Sensitization & awareness to stop violence before it starts.' },
  { step: '2', title: 'Protect', desc: 'Safe spaces, referrals and immediate response for those at risk.' },
  { step: '3', title: 'Restore', desc: 'Medical care, counseling and case management for survivors.' },
  { step: '4', title: 'Rebuild', desc: 'Livelihoods, education and advocacy for lasting resilience.' },
];

export default function WhatWeDoPage() {
  return (
    <main id="main-content">
      <RevealObserver />

      <section
        style={{
          padding: 'clamp(36px,4.5vw,52px) clamp(18px,5vw,64px) clamp(32px,4vw,48px)',
          background: 'linear-gradient(165deg,#2E1B47,#4B2E83)',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, backgroundImage: GRAIN, mixBlendMode: 'overlay', opacity: 0.35 }} />
        <div style={{ position: 'relative', maxWidth: 1000, margin: '0 auto' }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '.2em',
              textTransform: 'uppercase',
              color: '#FFCB6B',
              marginBottom: 14,
            }}
          >
            What we do
          </div>
          <h1 style={{ fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 800, letterSpacing: '-.03em', color: '#fff', maxWidth: '17ch' }}>
            From prevention to recovery — we walk the whole way.
          </h1>
          <p style={{ fontSize: 'clamp(15px,1.2vw,17px)', color: 'rgba(255,255,255,.8)', maxWidth: 620, marginTop: 18, lineHeight: 1.6 }}>
            Our programs combine immediate humanitarian relief with long-term resilience — so communities don&apos;t just
            survive crisis, they recover with dignity.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section style={{ padding: 'clamp(32px,4vw,56px) clamp(18px,5vw,64px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {programs.map((p) => (
            <div
              key={p.title}
              id={p.id}
              data-reveal
              className="stack-m"
              style={{
                display: 'flex',
                gap: 'clamp(18px,2.6vw,32px)',
                alignItems: 'flex-start',
                border: '1px solid rgba(28,22,38,.09)',
                borderRadius: 18,
                padding: 'clamp(20px,2.6vw,32px)',
                background: '#fff',
                flexWrap: 'wrap',
                scrollMarginTop: 90,
              }}
            >
              <div
                style={{
                  flex: '0 0 auto',
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: p.iconBg,
                }}
              >
                <p.Icon size={25} color={p.iconColor} strokeWidth={1.8} />
              </div>
              <div style={{ flex: '1 1 320px', minWidth: 240 }}>
                <div
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: '.16em',
                    textTransform: 'uppercase',
                    color: '#9966CC',
                    marginBottom: 6,
                  }}
                >
                  {p.tag}
                </div>
                <h3 style={{ fontSize: 'clamp(19px,2.2vw,24px)', fontWeight: 800, marginBottom: 9 }}>{p.title}</h3>
                <p style={{ fontSize: 14.5, color: '#4a4258', lineHeight: 1.6, marginBottom: 14 }}>{p.long}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {p.chips.map((c) => (
                    <span
                      key={c}
                      style={{
                        background: '#F4EEFB',
                        color: '#4B2E83',
                        fontSize: 13,
                        fontWeight: 600,
                        padding: '7px 14px',
                        borderRadius: 999,
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section style={{ padding: 'clamp(32px,4vw,56px) clamp(18px,5vw,64px)', background: '#fff' }}>
        <div data-reveal style={{ maxWidth: 1080, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(22px,2.6vw,30px)', fontWeight: 800, marginBottom: 12 }}>Our approach</h2>
          <p style={{ fontSize: 15, color: '#6b6478', maxWidth: 620, marginBottom: 32 }}>
            A continuum of care that meets people where they are.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 0 }}>
            {approach.map((a) => (
              <div key={a.step} style={{ padding: 24, borderLeft: '2px solid #EBDDF7', position: 'relative' }}>
                <div
                  style={{
                    fontFamily: "'Bricolage Grotesque'",
                    fontWeight: 800,
                    fontSize: 15,
                    color: '#fff',
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: '#9966CC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 18,
                  }}
                >
                  {a.step}
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{a.title}</h4>
                <p style={{ fontSize: 14, color: '#6b6478', lineHeight: 1.55 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
