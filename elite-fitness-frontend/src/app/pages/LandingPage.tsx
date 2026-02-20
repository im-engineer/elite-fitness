import { Link } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { Dumbbell, Users, TrendingUp, ShoppingBag, ArrowRight, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function LandingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      features: ['Access to gym floor', '1 class per week', 'Basic equipment', 'Locker access'],
      popular: false,
    },
    {
      name: 'Pro',
      price: '$79',
      period: '/month',
      features: ['All Starter features', 'Unlimited classes', 'Personal trainer (2x/month)', 'Nutrition guidance', 'Premium equipment'],
      popular: true,
    },
    {
      name: 'Elite',
      price: '$149',
      period: '/month',
      features: ['All Pro features', 'Personal trainer (weekly)', 'Custom meal plans', '24/7 gym access', 'Recovery zone access'],
      popular: false,
    },
  ];

  const trainers = [
    { name: 'Sarah Johnson', specialty: 'Strength & Conditioning', image: 'https://images.unsplash.com/photo-1643142314134-dd4527289af7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjB3b3Jrb3V0fGVufDF8fHx8MTc2OTI1Mzg3MHww&ixlib=rb-4.1.0&q=80&w=400' },
    { name: 'Marcus Chen', specialty: 'HIIT & Cardio', image: 'https://images.unsplash.com/photo-1761971975769-97e598bf526b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBmaXRuZXNzfGVufDF8fHx8MTc2OTE1ODYzMXww&ixlib=rb-4.1.0&q=80&w=400' },
    { name: 'Emma Rodriguez', specialty: 'Yoga & Wellness', image: 'https://images.unsplash.com/photo-1731695603883-804df24274bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwYXBwYXJlbHxlbnwxfHx8fDE3NjkyNTM4NzB8MA&ixlib=rb-4.1.0&q=80&w=400' },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/10 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="w-8 h-8 text-[#1e2a3a]" />
              <span className="text-2xl font-bold text-[#1e2a3a]">Elite Fitness</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#plans" className="text-[#2a3240] hover:text-[#1e2a3a] transition-colors">Plans</a>
              <a href="#trainers" className="text-[#2a3240] hover:text-[#1e2a3a] transition-colors">Trainers</a>
              <a href="#store" className="text-[#2a3240] hover:text-[#1e2a3a] transition-colors">Store</a>
              <Link to="/login" className="px-6 py-2 rounded-full bg-[#1e2a3a] text-white hover:bg-[#2a3a4a] transition-all">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#1e2a3a] mb-6 leading-tight">
                Transform Your Body,
                <span className="text-[#6b9080]"> Elevate Your Life</span>
              </h1>
              <p className="text-lg text-[#5a6675] mb-8 leading-relaxed">
                Experience premium fitness with personalized training, expert guidance,
                and state-of-the-art facilities. Your journey to wellness starts here.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/member"
                  className="px-8 py-4 rounded-full bg-[#1e2a3a] text-white hover:bg-[#2a3a4a] transition-all inline-flex items-center gap-2 group"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="px-8 py-4 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
                  Watch Demo
                </button>
              </div>
            </div>
            <GlassCard className="p-2 h-[500px] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761971975769-97e598bf526b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBmaXRuZXNzfGVufDF8fHx8MTc2OTE1ODYzMXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern gym"
                className="w-full h-full object-cover rounded-2xl"
              />
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6b9080]/20 flex items-center justify-center">
                <Dumbbell className="w-8 h-8 text-[#6b9080]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e2a3a] mb-2">Expert Training</h3>
              <p className="text-[#5a6675]">Certified trainers dedicated to your success</p>
            </GlassCard>
            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#4ecdc4]/20 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#4ecdc4]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e2a3a] mb-2">Track Progress</h3>
              <p className="text-[#5a6675]">Advanced analytics to monitor your journey</p>
            </GlassCard>
            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#d4a373]/20 flex items-center justify-center">
                <Users className="w-8 h-8 text-[#d4a373]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e2a3a] mb-2">Community</h3>
              <p className="text-[#5a6675]">Join a supportive fitness community</p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="plans" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1e2a3a] mb-4">Choose Your Plan</h2>
            <p className="text-lg text-[#5a6675]">Flexible options to fit your lifestyle</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <GlassCard
                key={plan.name}
                className={`p-8 ${plan.popular ? 'ring-2 ring-[#6b9080]' : ''}`}
                hover
              >
                {plan.popular && (
                  <span className="inline-block px-4 py-1 rounded-full bg-[#6b9080] text-white text-sm font-medium mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold text-[#1e2a3a] mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-[#1e2a3a]">{plan.price}</span>
                  <span className="text-[#5a6675]">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-[#5a6675]">
                      <Check className="w-5 h-5 text-[#6b9080] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-full transition-all ${
                  plan.popular
                    ? 'bg-[#1e2a3a] text-white hover:bg-[#2a3a4a]'
                    : 'backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50'
                }`}>
                  Get Started
                </button>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section id="trainers" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1e2a3a] mb-4">Meet Your Trainers</h2>
            <p className="text-lg text-[#5a6675]">Expert guidance every step of the way</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {trainers.map((trainer) => (
              <GlassCard key={trainer.name} className="p-6" hover>
                <div className="aspect-square mb-4 rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-[#1e2a3a] mb-1">{trainer.name}</h3>
                <p className="text-[#5a6675]">{trainer.specialty}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Merch Preview */}
      <section id="store" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1e2a3a] mb-4">Elite Fitness Merch</h2>
            <p className="text-lg text-[#5a6675]">Premium fitness apparel and accessories</p>
          </div>
          <GlassCard className="p-8" hover>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-[#1e2a3a] mb-2">
                  New Collection Available
                </h3>
                <p className="text-[#5a6675] mb-4">
                  Performance wear designed for champions
                </p>
                <Link
                  to="/store"
                  className="inline-flex items-center gap-2 text-[#1e2a3a] font-medium hover:gap-3 transition-all"
                >
                  Shop Now
                  <ShoppingBag className="w-5 h-5" />
                </Link>
              </div>
              <div className="hidden md:block">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1731695603883-804df24274bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwYXBwYXJlbHxlbnwxfHx8fDE3NjkyNTM4NzB8MA&ixlib=rb-4.1.0&q=80&w=400"
                  alt="Fitness apparel"
                  className="w-64 h-64 object-cover rounded-2xl"
                />
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Dumbbell className="w-6 h-6 text-[#1e2a3a]" />
            <span className="text-xl font-bold text-[#1e2a3a]">Elite Fitness</span>
          </div>
          <p className="text-[#5a6675]">© 2026 Elite Fitness. Elevating fitness experiences.</p>
        </div>
      </footer>
    </div>
  );
}