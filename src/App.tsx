import { useState, useRef, useEffect } from 'react';
import { ButterflyScene } from './ButterflyScene';

interface Stat {
  value: string;
  label: string;
  icon: string;
  color: string;
}

interface Threat {
  title: string;
  description: string;
  icon: string;
  impact: string;
}

interface Action {
  title: string;
  description: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
}

interface SpeciesInfo {
  name: string;
  status: string;
  statusColor: string;
  population: string;
  habitat: string;
  role: string;
  dotColor: string;
}

const STATS: Stat[] = [
  { value: '75%', label: 'of food crops rely on pollinators', icon: '🌾', color: 'from-amber-500 to-yellow-400' },
  { value: '40%', label: 'of pollinator species face extinction', icon: '⚠️', color: 'from-red-500 to-orange-400' },
  { value: '$235B', label: 'annual value of pollination globally', icon: '💰', color: 'from-green-500 to-emerald-400' },
  { value: '90%', label: 'of wild plants need animal pollination', icon: '🌺', color: 'from-pink-500 to-rose-400' },
];

const THREATS: Threat[] = [
  {
    title: 'Habitat Loss',
    description: 'Urbanization and agriculture destroy wildflower meadows and nesting sites that pollinators depend on for survival.',
    icon: '🏗️',
    impact: 'Primary threat — destroys 97% of wildflower meadows since 1930s',
  },
  {
    title: 'Pesticide Use',
    description: 'Neonicotinoids and other chemicals impair pollinator navigation, reproduction, and immune systems.',
    icon: '☠️',
    impact: 'Causes colony collapse and reduces bee populations by up to 50%',
  },
  {
    title: 'Climate Change',
    description: 'Shifting seasons disrupt the timing between flower blooming and pollinator emergence, breaking ecological synchrony.',
    icon: '🌡️',
    impact: 'Phenological mismatch threatens 30% of plant-pollinator pairs',
  },
  {
    title: 'Invasive Species',
    description: 'Non-native plants and predators compete with and prey upon native pollinator populations.',
    icon: '🦟',
    impact: 'Displaces native species and spreads diseases to vulnerable populations',
  },
];

const ACTIONS: Action[] = [
  {
    title: 'Plant a Pollinator Garden',
    description: 'Grow native wildflowers, herbs, and shrubs that provide nectar and pollen throughout the growing season.',
    icon: '🌻',
    difficulty: 'Easy',
  },
  {
    title: 'Stop Using Pesticides',
    description: 'Switch to organic pest control methods like companion planting, beneficial insects, and natural repellents.',
    icon: '🚫',
    difficulty: 'Easy',
  },
  {
    title: 'Create Nesting Habitats',
    description: 'Leave bare soil patches for ground-nesting bees, install bee hotels, and keep dead wood for cavity nesters.',
    icon: '🏠',
    difficulty: 'Medium',
  },
  {
    title: 'Support Conservation Orgs',
    description: 'Donate to or volunteer with organizations like Xerces Society, Butterfly Conservation, or local wildlife trusts.',
    icon: '🤝',
    difficulty: 'Easy',
  },
  {
    title: 'Advocate for Policy Change',
    description: 'Support bans on harmful pesticides, push for pollinator-friendly farming subsidies, and protect critical habitats.',
    icon: '📢',
    difficulty: 'Advanced',
  },
  {
    title: 'Participate in Citizen Science',
    description: 'Join butterfly counts, bee monitoring programs, and pollinator surveys to help scientists track population changes.',
    icon: '🔬',
    difficulty: 'Medium',
  },
];

const SPECIES_INFO: SpeciesInfo[] = [
  {
    name: 'Monarch Butterfly',
    status: 'Endangered',
    statusColor: 'text-red-400',
    population: 'Declined 80% since the 1990s',
    habitat: 'Milkweed meadows, migration corridors across North America',
    role: 'Long-distance pollinator covering 3,000+ miles, critical for wildflower reproduction',
    dotColor: 'bg-orange-500',
  },
  {
    name: 'Blue Morpho',
    status: 'Near Threatened',
    statusColor: 'text-yellow-400',
    population: 'Declining due to deforestation',
    habitat: 'Tropical rainforests of Central and South America',
    role: 'Rainforest pollinator and indicator species for forest health',
    dotColor: 'bg-blue-500',
  },
  {
    name: 'Swallowtail',
    status: 'Varies by subspecies',
    statusColor: 'text-yellow-300',
    population: 'Several subspecies critically endangered',
    habitat: 'Diverse — meadows, gardens, woodland edges',
    role: 'Generalist pollinator supporting agricultural and wild ecosystems',
    dotColor: 'bg-yellow-500',
  },
  {
    name: 'Painted Lady',
    status: 'Least Concern',
    statusColor: 'text-green-400',
    population: 'Stable but migratory patterns disrupted',
    habitat: 'Global distribution — the most widespread butterfly species',
    role: 'Massive migratory pollinator — billions cross the Sahara annually',
    dotColor: 'bg-orange-400',
  },
  {
    name: 'Red Admiral',
    status: 'Least Concern',
    statusColor: 'text-green-400',
    population: 'Stable in most regions',
    habitat: 'Temperate forests, gardens, and parks',
    role: 'Key late-season pollinator active into autumn when others decline',
    dotColor: 'bg-red-800',
  },
];

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

function StatCard({ stat, delay }: { stat: Stat; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className={`bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-3xl mb-2">{stat.icon}</div>
      <div className={`text-3xl md:text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
        {stat.value}
      </div>
      <div className="text-gray-300 text-sm mt-2 leading-relaxed">{stat.label}</div>
    </div>
  );
}

function ThreatCard({ threat, delay }: { threat: Threat; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className={`bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-700 group ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <span className="text-4xl group-hover:scale-110 transition-transform">{threat.icon}</span>
        <div>
          <h3 className="text-lg font-bold text-white mb-1">{threat.title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-2">{threat.description}</p>
          <p className="text-red-400/80 text-xs font-medium italic">📉 {threat.impact}</p>
        </div>
      </div>
    </div>
  );
}

function ActionCard({ action, delay }: { action: Action; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const diffColor = action.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : action.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-purple-500/20 text-purple-400';
  return (
    <div
      ref={ref}
      className={`bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-green-500/30 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{action.icon}</span>
        <div>
          <h3 className="text-base font-bold text-white">{action.title}</h3>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${diffColor}`}>{action.difficulty}</span>
        </div>
      </div>
      <p className="text-gray-400 text-sm leading-relaxed">{action.description}</p>
    </div>
  );
}

function SpeciesCard({ species, delay }: { species: SpeciesInfo; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      ref={ref}
      className={`bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 cursor-pointer transition-all duration-700 hover:bg-white/10 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center gap-3">
        <span className={`w-4 h-4 rounded-full ${species.dotColor} shadow-lg shrink-0`}></span>
        <h3 className="text-base font-bold text-white flex-1">{species.name}</h3>
        <span className={`text-xs font-semibold ${species.statusColor}`}>{species.status}</span>
        <span className={`text-gray-500 text-xs transition-transform ${expanded ? 'rotate-180' : ''}`}>▼</span>
      </div>
      {expanded && (
        <div className="mt-4 space-y-2 text-sm animate-fade-in">
          <div className="flex gap-2">
            <span className="text-gray-500 shrink-0">📊 Population:</span>
            <span className="text-gray-300">{species.population}</span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-500 shrink-0">🌍 Habitat:</span>
            <span className="text-gray-300">{species.habitat}</span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-500 shrink-0">🔗 Ecological Role:</span>
            <span className="text-gray-300">{species.role}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function App() {
  const [showScene, setShowScene] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const pledgeRef = useRef<HTMLDivElement>(null);
  const pledgeInView = useInView(pledgeRef);
  const [pledgeChecks, setPledgeChecks] = useState<boolean[]>([false, false, false, false, false]);
  const [pledgeSigned, setPledgeSigned] = useState(false);
  const pledgeItems = [
    'Plant at least one native wildflower species',
    'Avoid using neonicotinoid pesticides',
    'Create a water source for pollinators',
    'Share pollinator awareness with others',
    'Support pollinator-friendly policies',
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const togglePledge = (i: number) => {
    setPledgeChecks(prev => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* ==================== HERO ==================== */}
      <section className="relative w-full h-screen overflow-hidden">
        {showScene && <ButterflyScene />}

        {/* Parallax overlay content */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10"
          style={{ transform: `translateY(${scrollY * 0.35}px)` }}
        >
          <div className="bg-black/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-3xl mx-4 text-center pointer-events-auto">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 leading-tight">
              <span className="bg-gradient-to-r from-amber-300 via-green-300 to-sky-300 bg-clip-text text-transparent">
                Wings of Change
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-2 font-medium">
              Pollinator Conservation Awareness Platform
            </p>
            <p className="text-sm md:text-base text-gray-400 mb-6 max-w-xl mx-auto leading-relaxed">
              Pollinators are vanishing at an alarming rate. Without butterflies, bees, and other pollinators, our food systems and ecosystems collapse. This interactive experience helps you understand why — and what you can do.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="#crisis"
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg shadow-green-500/25 text-sm"
              >
                Learn About the Crisis ↓
              </a>
              <a
                href="#action"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 border border-white/20 text-sm"
              >
                Take Action 🦋
              </a>
            </div>
          </div>
        </div>

        {/* Toggle animation button */}
        <button
          onClick={() => setShowScene(!showScene)}
          className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs text-white/70 hover:text-white transition-all z-20 cursor-pointer border border-white/10"
        >
          {showScene ? '⏸ Pause Scene' : '▶ Play Scene'}
        </button>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-white/50 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* ==================== PROBLEM STATEMENT ==================== */}
      <section className="py-8 bg-gradient-to-b from-gray-950 via-red-950/20 to-gray-950">
        <div className="max-w-5xl mx-auto px-6 text-center mb-10">
          <p className="text-red-400 text-xs font-bold tracking-[0.2em] uppercase mb-3">The World Problem We Solve</p>
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            The Global Pollinator Crisis
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Over 40% of insect pollinator species are declining worldwide. Butterflies, bees, and other pollinators are essential for food security, biodiversity, and ecosystem health — yet they face unprecedented threats. Our platform raises awareness, educates communities, and drives action.
          </p>
        </div>
      </section>

      {/* ==================== STATS ==================== */}
      <section id="crisis" className="py-12 bg-gray-950">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 text-center">By the Numbers</p>
          <h2 className="text-2xl md:text-3xl font-black text-center mb-10">Why Pollinators Matter</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <StatCard key={i} stat={stat} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== THREATS ==================== */}
      <section className="py-12 bg-gradient-to-b from-gray-950 to-gray-900">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-red-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 text-center">Understanding Threats</p>
          <h2 className="text-2xl md:text-3xl font-black text-center mb-10">What's Driving the Decline</h2>
          <div className="space-y-4">
            {THREATS.map((threat, i) => (
              <ThreatCard key={i} threat={threat} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SPECIES ==================== */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-blue-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 text-center">Species Guide</p>
          <h2 className="text-2xl md:text-3xl font-black text-center mb-3">Know Your Butterflies</h2>
          <p className="text-gray-400 text-center text-sm mb-8">The species you see in the garden above — click to learn their conservation status</p>
          <div className="space-y-3">
            {SPECIES_INFO.map((species, i) => (
              <SpeciesCard key={i} species={species} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ACTIONS ==================== */}
      <section id="action" className="py-12 bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 text-center">Make a Difference</p>
          <h2 className="text-2xl md:text-3xl font-black text-center mb-3">What You Can Do</h2>
          <p className="text-gray-400 text-center text-sm mb-10 max-w-lg mx-auto">Every action counts. Here are evidence-based steps you can take today to help protect pollinators in your community.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACTIONS.map((action, i) => (
              <ActionCard key={i} action={action} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PLEDGE ==================== */}
      <section className="py-12 bg-gray-950">
        <div ref={pledgeRef} className={`max-w-lg mx-auto px-6 transition-all duration-1000 ${pledgeInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/20 rounded-3xl p-8 border border-green-500/20">
            <p className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 text-center">Commit to Change</p>
            <h2 className="text-2xl font-black text-center mb-6">Pollinator Protection Pledge</h2>
            {!pledgeSigned ? (
              <>
                <div className="space-y-3 mb-6">
                  {pledgeItems.map((item, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group" onClick={() => togglePledge(i)}>
                      <span className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${pledgeChecks[i] ? 'bg-green-500 border-green-500' : 'border-gray-600 group-hover:border-green-400'}`}>
                        {pledgeChecks[i] && <span className="text-white text-xs">✓</span>}
                      </span>
                      <span className={`text-sm transition-colors ${pledgeChecks[i] ? 'text-green-300' : 'text-gray-400'}`}>{item}</span>
                    </label>
                  ))}
                </div>
                <button
                  onClick={() => pledgeChecks.some(Boolean) && setPledgeSigned(true)}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${pledgeChecks.some(Boolean) ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 shadow-lg shadow-green-500/25 cursor-pointer' : 'bg-gray-800 text-gray-600 cursor-not-allowed'}`}
                >
                  Sign My Pledge 🌍
                </button>
              </>
            ) : (
              <div className="text-center py-4 animate-fade-in">
                <div className="text-5xl mb-4">🦋🌸✨</div>
                <h3 className="text-xl font-bold text-green-400 mb-2">Thank You!</h3>
                <p className="text-gray-400 text-sm">
                  You pledged to {pledgeChecks.filter(Boolean).length} action{pledgeChecks.filter(Boolean).length > 1 ? 's' : ''} for pollinators.
                  Every small step helps protect our planet's most vital creatures.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== HOW THIS PROJECT SOLVES THE PROBLEM ==================== */}
      <section className="py-12 bg-gradient-to-b from-gray-950 to-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-amber-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 text-center">Our Approach</p>
          <h2 className="text-2xl md:text-3xl font-black text-center mb-10">How This Project Solves the Problem</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🎨',
                title: 'Emotional Connection',
                desc: 'The interactive butterfly garden creates an emotional bond with pollinator species, making conservation personal rather than abstract.',
              },
              {
                icon: '📚',
                title: 'Accessible Education',
                desc: 'Complex ecological data is presented through beautiful visuals, real-time simulation, and digestible statistics anyone can understand.',
              },
              {
                icon: '🚀',
                title: 'Actionable Solutions',
                desc: "We don't just highlight problems — we provide concrete, difficulty-rated actions and a personal pledge system to drive real behavioral change.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-base font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== UN SDGs ==================== */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-sky-400 text-xs font-bold tracking-[0.2em] uppercase mb-3">Global Alignment</p>
          <h2 className="text-2xl md:text-3xl font-black mb-6">UN Sustainable Development Goals</h2>
          <p className="text-gray-400 text-sm mb-8 max-w-xl mx-auto">This project directly supports multiple United Nations SDGs through pollinator conservation awareness.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { num: 2, title: 'Zero Hunger', color: 'bg-yellow-600', desc: 'Pollinators support 75% of food crops' },
              { num: 13, title: 'Climate Action', color: 'bg-green-700', desc: 'Healthy ecosystems mitigate climate change' },
              { num: 15, title: 'Life on Land', color: 'bg-lime-600', desc: 'Biodiversity conservation is at our core' },
              { num: 4, title: 'Quality Education', color: 'bg-red-600', desc: 'Interactive environmental awareness' },
            ].map((sdg, i) => (
              <div key={i} className={`${sdg.color} rounded-xl p-4 w-36 text-center transition-transform hover:scale-105`}>
                <div className="text-2xl font-black">SDG {sdg.num}</div>
                <div className="text-xs font-bold mt-1">{sdg.title}</div>
                <div className="text-[10px] mt-2 text-white/70">{sdg.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-10 bg-gray-950 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-2xl mb-3">🦋</div>
          <h3 className="font-bold text-lg mb-2">Wings of Change</h3>
          <p className="text-gray-500 text-sm mb-4">
            An interactive pollinator conservation awareness platform.
            <br />
            Built to educate, inspire, and drive action for our planet's most vital creatures.
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-xs text-gray-600">
            <span>Canvas-rendered butterfly simulation</span>
            <span>•</span>
            <span>Real-time wing physics</span>
            <span>•</span>
            <span>5 species with conservation data</span>
            <span>•</span>
            <span>Interactive pledge system</span>
          </div>
          <p className="text-gray-700 text-xs mt-6">
            © 2025 Wings of Change — Every wing beat matters.
          </p>
        </div>
      </footer>
    </div>
  );
}
