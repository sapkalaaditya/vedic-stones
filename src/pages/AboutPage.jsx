import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ShieldCheck,
  Sparkles,
  Globe,
  ArrowRight,
  Gem,
} from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About Us - Vedic Stones Heritage & Astrological Consecration');
  const { onOpenConsultation } = useOutletContext();

  const values = [
    {
      icon: Gem,
      title: '100% Natural & Untreated',
      description:
        'We never sell glass-filled, synthetic, or heated stones. Every gemstone is verified for zero artificial treatments.',
    },
    {
      icon: Sparkles,
      title: 'Vedic Prana Pratishtha',
      description:
        'Every talisman undergoes traditional Vedic energization by certified priests according to your Rashi and birth chart.',
    },
    {
      icon: ShieldCheck,
      title: 'Govt. Lab Certified',
      description:
        'Each purchase includes an authentic gemological certificate detailing weight (carats/ratti), origin, and optical properties.',
    },
    {
      icon: Globe,
      title: 'Ethical Direct Sourcing',
      description:
        'Sourced straight from ethical mining hubs across Jaipur, Sri Lanka, Madagascar, and Burma without middlemen.',
    },
  ];

  const milestones = [
    {
      year: '1998',
      title: 'Heritage Roots',
      desc: 'Founded as a family-owned astrological gemology studio in Johari Bazaar, Jaipur.',
    },
    {
      year: '2012',
      title: 'Lab Consecration Standards',
      desc: 'Pioneered zero-radiation Vedic cleansing rituals for astrological healing stones.',
    },
    {
      year: '2020',
      title: 'Global Consultations',
      desc: 'Expanded digital Kundli analysis and certified gemstone dispatches to 35+ countries.',
    },
    {
      year: '2024',
      title: 'The Modern Vedic Atelier',
      desc: 'Blended timeless sacred Vedic geometries with contemporary luxury crystal jewelry.',
    },
  ];

  const team = [
    {
      name: 'Pandit Rajesh Shastri',
      role: 'Chief Vedic Astrologer & Kundli Specialist',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    },
    {
      name: 'Dr. Ananya Roy',
      role: 'Head Gemologist (GIA Certified)',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    },
    {
      name: 'Vikramaditya Rathore',
      role: 'Master Craftsman & Sacred Metals Artisan',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    },
    {
      name: 'Meera Iyer',
      role: 'Chakra Therapy & Crystal Healer',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-24">
        {/* Page Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="accent">Sacred Lineage</Badge>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-heading-hero font-bold text-slate-900 tracking-tight">
            The Science &amp; Spirit of <br />
            <span className="text-amber-700 italic">Vedic Gemstones</span>
          </h1>
          <p className="text-sm sm:text-base md:text-body-lg text-slate-600 leading-relaxed">
            At <strong>Vedic Stones</strong>, we bridge ancient Jyotish wisdom with rigorous gemological authentication to deliver stones that truly transform lives.
          </p>
        </div>

        {/* Narrative & Image Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[16/10]">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&auto=format&fit=crop&q=80"
              alt="Raw and Polished Vedic Gemstones"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Why Vedic Energization Matters
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              In ancient Vedic tradition, gemstones are not merely ornaments; they are cosmic antennas that channel the radiant frequencies of the Navagrahas (nine planetary deities).
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Before reaching you, every stone in our studio is consecrated using authentic Vedic rituals — washed with Panchamrit, charged with Vedic bīja mantras, and purified under the right planetary muhurta.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <Button
                variant="primary"
                size="md"
                onClick={() => onOpenConsultation?.('Zodiac & Birth Chart Recommendation')}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Schedule Astro Consultation
              </Button>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div>
          <SectionHeader
            badgeText="Our Promise"
            title="Standards of Consecration & Purity"
            subtitle="Every single gemstone is hand-inspected, unheated, and blessed according to Vedic texts."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Card
                  key={i}
                  className="p-6 bg-white border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-2">
                      {v.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Timeline / Journey Section */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#faf8f5] border border-slate-200">
          <SectionHeader
            badgeText="Our Heritage"
            title="A Quarter-Century of Sacred Dedication"
            subtitle="From a revered atelier in Jaipur to an international community of spiritual seekers."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative space-y-2">
                <div className="font-cinzel text-2xl font-bold text-amber-700">
                  {m.year}
                </div>
                <h4 className="font-serif text-base font-bold text-slate-900">
                  {m.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Astrologers */}
        <div>
          <SectionHeader
            badgeText="Guidance"
            title="Meet Our Astrologers & Gemologists"
            subtitle="Devoted practitioners combining Vedic astrology with scientific gem analysis."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {team.map((member, i) => (
              <Card
                key={i}
                className="bg-white border border-slate-200 overflow-hidden text-center group"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-serif text-base font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-xs text-amber-700 mt-1">{member.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#1f2421] text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
              Begin Your Astrological Transformation
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Explore our best seller consecrated bracelets or receive a personalized birth chart gemstone reading.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              to="/#products"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-lg bg-white text-slate-950 hover:bg-amber-400 font-semibold text-xs tracking-wider uppercase transition-colors"
            >
              Shop Best Sellers
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
