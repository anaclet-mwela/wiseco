import { useEffect, useState, useRef } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, ChevronRight, Users, 
  Briefcase, Package, CheckCircle, Shield, Clock, 
  Award, TrendingUp, Building2, HardHat, Truck, 
  FileText, Utensils, Send, ExternalLink, Factory,
  GraduationCap, FileCheck, Globe
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { toast } from 'sonner';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Présentation', href: '#about' },
    { label: 'Mission & Vision', href: '#mission' },
    { label: 'Services', href: '#activities' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        <a 
          href="#hero" 
          onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-lg bg-brand-gradient flex items-center justify-center">
            <span className="text-white font-bold text-lg">W</span>
          </div>
          <div className={`hidden sm:block ${isScrolled ? 'text-[#1e3c8d]' : 'text-white'}`}>
            <span className="font-bold text-sm leading-tight block">W.I.S.E.CO</span>
            <span className="text-xs opacity-80">Winner Services</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
              className={`text-sm font-medium transition-all duration-300 hover:text-[#d4af37] relative group ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
            className="btn-primary text-sm"
          >
            Contactez-nous
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            isScrolled ? 'text-[#1e3c8d]' : 'text-white'
          }`}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="container-custom py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
              className="py-3 px-4 text-gray-700 hover:bg-[#1e3c8d]/5 hover:text-[#1e3c8d] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
            className="btn-primary text-center mt-2"
          >
            Contactez-nous
          </a>
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/hero-bg.jpg" 
          alt="Modern office" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1f4b]/95 via-[#1e3c8d]/85 to-[#1e3c8d]/70" />
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-white/10 animate-float" />
        <div className="absolute bottom-40 right-40 w-32 h-32 rounded-full bg-[#d4af37]/10 animate-float-delayed" />
        <div className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-[#d4af37]/30" />
      </div>

      <div className="container-custom relative z-10 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                PROFIL INSTITUTIONNEL 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span 
                className={`block transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                Winner Services
              </span>
              <span 
                className={`block transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '520ms' }}
              >
                Company
              </span>
              <span 
                className={`block text-[#d4af37] transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '640ms' }}
              >
                W.I.S.E.CO
              </span>
            </h1>

            <p 
              className={`text-lg sm:text-xl text-white/90 mb-8 max-w-xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '760ms' }}
            >
              Services Intégrés aux Entreprises en République Démocratique du Congo
            </p>

            <div 
              className={`flex flex-wrap gap-6 mb-10 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '880ms' }}
            >
              <a 
                href="mailto:contact@wiseco.cd" 
                className="flex items-center gap-2 text-white/80 hover:text-[#d4af37] transition-colors"
              >
                <Mail size={18} />
                <span>contact@wiseco.cd</span>
              </a>
              <a 
                href="tel:+243858913191" 
                className="flex items-center gap-2 text-white/80 hover:text-[#d4af37] transition-colors"
              >
                <Phone size={18} />
                <span>+243 858 913 191</span>
              </a>
            </div>

            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transitionDelay: '1000ms' }}
            >
              <button onClick={scrollToContact} className="btn-primary animate-pulse-glow">
                Contactez-nous
              </button>
            </div>
          </div>

          {/* Right Side - Stats Cards */}
          <div 
            className={`hidden lg:grid grid-cols-2 gap-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 card-hover">
              <Building2 className="w-10 h-10 text-[#d4af37] mb-4" />
              <h3 className="text-3xl font-bold text-white mb-1">SARL</h3>
              <p className="text-white/70 text-sm">Forme Juridique</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 card-hover mt-8">
              <Award className="w-10 h-10 text-[#d4af37] mb-4" />
              <h3 className="text-2xl font-bold text-white mb-1">RCCM</h3>
              <p className="text-white/70 text-xs">CD/LSHI/RCC/17-B-5254</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 card-hover">
              <FileCheck className="w-10 h-10 text-[#d4af37] mb-4" />
              <h3 className="text-2xl font-bold text-white mb-1">NIF</h3>
              <p className="text-white/70 text-xs">A190808841G</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 card-hover mt-8">
              <MapPin className="w-10 h-10 text-[#d4af37] mb-4" />
              <h3 className="text-lg font-bold text-white mb-1">Lubumbashi</h3>
              <p className="text-white/70 text-sm">RDC</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const expertiseAreas = [
    'Ressources Humaines & Formation',
    'Sous-traitance Opérationnelle',
    'Services Douaniers',
    'Solutions d\'Approvisionnement',
  ];

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span 
              className={`section-label block mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              01 / PRÉSENTATION GÉNÉRALE
            </span>
            
            <h2 
              className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-6 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Qui Sommes-Nous?
            </h2>

            <div 
              className={`space-y-4 text-gray-600 mb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <p className="leading-relaxed">
                Winner Services Company (W.I.S.E.CO) est une société de droit congolais spécialisée 
                dans les <strong className="text-[#1e3c8d]">services intégrés aux entreprises</strong>. 
                Nous intervenons dans les domaines des ressources humaines, de la sous-traitance 
                opérationnelle, des services douaniers et des solutions d'approvisionnement professionnel.
              </p>
              <p className="leading-relaxed">
                Notre expertise nous permet d'accompagner les entreprises opérant en RDC avec des 
                solutions <strong className="text-[#1e3c8d]">professionnelles, fiables et durables</strong>, 
                alliant conformité réglementaire et excellence opérationnelle.
              </p>
            </div>

            {/* Info Cards */}
            <div 
              className={`grid grid-cols-2 gap-4 mb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <div className="bg-[#f8f9fa] rounded-lg p-4 border-l-4 border-[#1e3c8d]">
                <span className="text-xs text-gray-500 block mb-1">Forme Juridique</span>
                <span className="font-semibold text-[#0f1f4b]">SARL</span>
              </div>
              <div className="bg-[#f8f9fa] rounded-lg p-4 border-l-4 border-[#d4af37]">
                <span className="text-xs text-gray-500 block mb-1">RCCM</span>
                <span className="font-semibold text-[#0f1f4b] text-sm">CD/LSHI/RCC/17-B-5254</span>
              </div>
              <div className="bg-[#f8f9fa] rounded-lg p-4 border-l-4 border-[#1e3c8d]">
                <span className="text-xs text-gray-500 block mb-1">NIF</span>
                <span className="font-semibold text-[#0f1f4b]">A190808841G</span>
              </div>
              <div className="bg-[#f8f9fa] rounded-lg p-4 border-l-4 border-[#d4af37]">
                <span className="text-xs text-gray-500 block mb-1">Localisation</span>
                <span className="font-semibold text-[#0f1f4b] text-sm">Lubumbashi, RDC</span>
              </div>
            </div>

            {/* Expertise Tags */}
            <div 
              className={`transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              <span className="text-sm font-semibold text-[#0f1f4b] block mb-3">Nos Domaines d'Expertise</span>
              <div className="flex flex-wrap gap-2">
                {expertiseAreas.map((area, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-[#1e3c8d]/10 text-[#1e3c8d] rounded-full text-sm font-medium hover:bg-[#1e3c8d] hover:text-white transition-all duration-300 cursor-default"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div 
            className={`relative transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="relative">
              <img 
                src="/images/about-portrait.jpg" 
                alt="Professional" 
                className="rounded-2xl shadow-2xl w-full"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-[#0f1f4b]">7+</span>
                  <p className="text-sm text-gray-500">Années d'expérience</p>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#1e3c8d]/10 rounded-full -z-10" />
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#d4af37]/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Mission & Vision Section
function MissionVisionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const missionPillars = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Expertise Technique',
      description: 'Maîtrise des processus métiers et des standards internationaux',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Conformité Réglementaire',
      description: 'Respect strict des lois et réglementations congolaises',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Efficacité Opérationnelle',
      description: 'Optimisation des ressources et des délais d\'exécution',
    },
  ];

  const values = [
    { icon: <Award className="w-5 h-5" />, title: 'Intégrité', description: 'Éthique et transparence' },
    { icon: <Briefcase className="w-5 h-5" />, title: 'Professionnalisme', description: 'Excellence opérationnelle' },
    { icon: <TrendingUp className="w-5 h-5" />, title: 'Innovation', description: 'Solutions modernes' },
    { icon: <Users className="w-5 h-5" />, title: 'Engagement', description: 'Dévouement client' },
    { icon: <Star className="w-5 h-5" />, title: 'Excellence', description: 'Solutions haute performance' },
    { icon: <Globe className="w-5 h-5" />, title: 'Adaptabilité', description: 'Réponses sur mesure' },
  ];

  return (
    <section id="mission" ref={sectionRef} className="section-padding bg-[#f8f9fa]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Mission */}
          <div>
            <span 
              className={`section-label block mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              02 / MISSION
            </span>
            
            <h2 
              className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Notre Mission
            </h2>

            <p 
              className={`text-lg text-[#d4af37] font-medium mb-6 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              Notre Engagement Quotidien
            </p>

            <p 
              className={`text-gray-600 leading-relaxed mb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Offrir des solutions <strong className="text-[#1e3c8d]">professionnelles, fiables et durables</strong> aux 
              entreprises opérant en République Démocratique du Congo, en combinant expertise technique, 
              conformité réglementaire et efficacité opérationnelle.
            </p>

            <div className="space-y-4">
              {missionPillars.map((pillar, index) => (
                <div 
                  key={index}
                  className={`flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 card-hover ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-[#1e3c8d]/10 rounded-lg flex items-center justify-center text-[#1e3c8d] flex-shrink-0">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0f1f4b] mb-1">{pillar.title}</h4>
                    <p className="text-sm text-gray-500">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vision */}
          <div>
            <span 
              className={`section-label block mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              02 / VISION
            </span>
            
            <h2 
              className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              Notre Vision
            </h2>

            <p 
              className={`text-lg text-[#d4af37] font-medium mb-6 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Notre Ambition Stratégique
            </p>

            <p 
              className={`text-gray-600 leading-relaxed mb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '250ms' }}
            >
              Devenir une <strong className="text-[#1e3c8d]">référence nationale et régionale</strong> dans les 
              services intégrés aux entreprises, en apportant des solutions structurées, performantes 
              et adaptées aux exigences du marché.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {values.map((value, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 group cursor-default ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: `${400 + index * 80}ms` }}
                >
                  <div className="text-[#d4af37] mb-2 group-hover:scale-110 transition-transform">
                    {value.icon}
                  </div>
                  <h4 className="font-semibold text-[#0f1f4b] text-sm mb-1">{value.title}</h4>
                  <p className="text-xs text-gray-500">{value.description}</p>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div 
              className={`bg-[#1e3c8d] rounded-xl p-6 text-white relative overflow-hidden transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <p className="text-lg font-medium italic relative z-10">
                "L'excellence n'est pas un acte, mais une habitude."
              </p>
              <p className="text-[#d4af37] text-sm mt-2 relative z-10">— Aristote</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Activities Overview Section
function ActivitiesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const activities = [
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Ressources Humaines',
      description: 'Recrutement, formation et gestion complète du personnel',
      image: '/images/hr-meeting.jpg',
      href: '#hr-details',
    },
    {
      icon: <Factory className="w-10 h-10" />,
      title: 'Opérations Industrielles',
      description: 'Sous-traitance minière, BTP et services logistiques',
      image: '/images/industrial-ops.jpg',
      href: '#industrial-details',
    },
    {
      icon: <Package className="w-10 h-10" />,
      title: 'Fourniture & Solutions',
      description: 'EPI, printing et logistique alimentaire',
      image: '/images/supply-equipment.jpg',
      href: '#supply-details',
    },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="activities" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span 
            className={`section-label block mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            03
          </span>
          <h2 
            className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Nos Pôles d'Activités
          </h2>
          <p 
            className={`text-gray-600 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Trois piliers stratégiques au service de votre entreprise, couvrant l'ensemble 
            de vos besoins opérationnels en RDC
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <div 
              key={index}
              className={`group bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 card-hover cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
              onClick={() => scrollToSection(activity.href)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f4b]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center mb-2 transition-transform duration-300 group-hover:rotate-12">
                    {activity.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0f1f4b] mb-2 group-hover:text-[#1e3c8d] transition-colors">
                  {activity.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{activity.description}</p>
                <div className="flex items-center text-[#d4af37] font-medium text-sm group-hover:gap-2 transition-all">
                  <span>En savoir plus</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// HR Details Section
function HRDetailsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: 'Recrutement & Sélection',
      description: 'Identification et sélection de profils qualifiés selon vos critères spécifiques',
    },
    {
      title: 'Mise à Disposition',
      description: 'Fourniture de main-d\'œuvre spécialisée et temporaire',
    },
    {
      title: 'Gestion Administrative',
      description: 'Gestion complète de la paie et des dossiers du personnel',
    },
    {
      title: 'Encadrement sur Site',
      description: 'Supervision professionnelle des équipes sur vos sites',
    },
  ];

  const compliance = [
    { abbr: 'CNSS', name: 'Caisse Nationale de Sécurité Sociale' },
    { abbr: 'ONEM', name: 'Office National de l\'Emploi' },
    { abbr: 'INPP', name: 'Institut National de Préparation Professionnelle' },
  ];

  return (
    <section id="hr-details" ref={sectionRef} className="section-padding bg-[#f8f9fa]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div 
            className={`relative transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <img 
              src="/images/hr-meeting.jpg" 
              alt="HR Meeting" 
              className="rounded-2xl shadow-2xl w-full"
            />
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#1e3c8d] rounded-full flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-[#0f1f4b]">INPP</span>
                  <p className="text-xs text-gray-500">Partenaire Formation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span 
              className={`section-label block mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              03 / PÔLE 1
            </span>
            
            <h2 
              className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              Ressources Humaines & Formation
            </h2>

            <p 
              className={`text-lg text-[#d4af37] font-medium mb-6 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Services RH Complets
            </p>

            {/* Services Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-[#1e3c8d] ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <h4 className="font-semibold text-[#0f1f4b] mb-1">{service.title}</h4>
                  <p className="text-sm text-gray-500">{service.description}</p>
                </div>
              ))}
            </div>

            {/* Compliance */}
            <div 
              className={`mb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <h4 className="font-semibold text-[#0f1f4b] mb-3">Conformité Légale</h4>
              <div className="flex flex-wrap gap-2">
                {compliance.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-[#1e3c8d]/10 rounded-lg px-4 py-2 flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4 text-[#1e3c8d]" />
                    <div>
                      <span className="font-semibold text-[#1e3c8d] text-sm">{item.abbr}</span>
                      <span className="text-xs text-gray-500 ml-1">- {item.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Training Center */}
            <div 
              className={`bg-[#1e3c8d] rounded-xl p-6 text-white transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#d4af37]" />
                Centre de Formation Professionnelle
              </h4>
              <p className="text-sm text-white/80 mb-4">
                W.I.S.E.CO dispose de son propre centre de formation collaborant avec l'INPP pour 
                renforcer les compétences techniques et professionnelles des travailleurs.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Certification Reconnue', 'Compétences Techniques', 'Développement Continu'].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Industrial Operations Section
function IndustrialSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Factory className="w-6 h-6" />,
      title: 'Sous-traitance Minière',
      description: 'Services opérationnels pour l\'industrie extractive : terrassement, transport, manutention et support logistique',
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'BTP & Travaux Publics',
      description: 'Construction, rénovation et maintenance d\'infrastructures avec respect des normes techniques',
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Logistique & Manutention',
      description: 'Gestion des flux, stockage, transport et manutention de marchandises',
    },
    {
      icon: <HardHat className="w-6 h-6" />,
      title: 'Services Généraux',
      description: 'Support opérationnel complet : maintenance, sécurité, nettoyage et gestion des installations',
    },
  ];

  const advantages = [
    { title: 'Réactivité', description: 'Intervention rapide' },
    { title: 'Flexibilité', description: 'Solutions adaptées' },
    { title: 'Expertise', description: 'Personnel qualifié' },
    { title: 'Partenariat', description: 'Collaboration long terme' },
    { title: '24/7', description: 'Disponibilité totale' },
  ];

  const customsServices = [
    { title: 'Suivi Import/Export', description: 'Procédures complètes de dédouanement' },
    { title: 'Gestion des Dossiers', description: 'Traitement et suivi des documents' },
    { title: 'Interface Administrative', description: 'Relations avec les autorités douanières' },
    { title: 'Conseil Réglementaire', description: 'Expertise en réglementation douanière' },
  ];

  return (
    <section id="industrial-details" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span 
              className={`section-label block mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              03 / PÔLE 2
            </span>
            
            <h2 
              className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Opérations & Services Industriels
            </h2>

            <p 
              className={`text-lg text-[#d4af37] font-medium mb-6 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              Sous-traitance Opérationnelle
            </p>

            {/* Services */}
            <div className="space-y-4 mb-8">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className={`flex items-start gap-4 bg-[#f8f9fa] rounded-xl p-4 hover:bg-[#1e3c8d]/5 transition-all duration-300 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="w-10 h-10 bg-[#1e3c8d] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    {service.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0f1f4b] mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-500">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Advantages */}
            <div 
              className={`grid grid-cols-5 gap-2 mb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              {advantages.map((adv, index) => (
                <div 
                  key={index}
                  className="text-center p-3 bg-[#d4af37]/10 rounded-lg hover:bg-[#d4af37] hover:text-white transition-all duration-300 group"
                >
                  <p className="font-semibold text-sm text-[#0f1f4b] group-hover:text-white">{adv.title}</p>
                  <p className="text-xs text-gray-500 group-hover:text-white/80">{adv.description}</p>
                </div>
              ))}
            </div>

            {/* Customs Services */}
            <div 
              className={`bg-[#0f1f4b] rounded-xl p-6 text-white transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#d4af37]" />
                Services Douaniers & Facilitation
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {customsServices.map((service, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">{service.title}</p>
                      <p className="text-xs text-white/70">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div 
            className={`order-1 lg:order-2 relative transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <img 
              src="/images/industrial-ops.jpg" 
              alt="Industrial Operations" 
              className="rounded-2xl shadow-2xl w-full"
            />
            {/* Decorative */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#d4af37]/20 rounded-full -z-10" />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-[#0f1f4b]">24/7</span>
                  <p className="text-xs text-gray-500">Disponibilité</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Supply Solutions Section
function SupplySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    {
      title: 'Équipements Professionnels',
      icon: <HardHat className="w-6 h-6" />,
      items: [
        'EPI (Équipements de Protection Individuelle)',
        'Uniformes personnalisés avec broderie',
        'Matériel de sécurité industrielle',
        'Équipements techniques spécialisés',
      ],
      image: '/images/supply-equipment.jpg',
    },
    {
      title: 'Impression & Printing',
      icon: <FileText className="w-6 h-6" />,
      items: [
        'Fardes et chemises à rabats personnalisées',
        'Rapports annuels reliés professionnels',
        'Dossiers d\'appel d\'offres complets',
        'Papier en-tête personnalisé',
      ],
      image: '/images/supply-printing.jpg',
    },
  ];

  const rations = [
    { title: 'Rations Sèches', description: 'Produits de qualité certifiée' },
    { title: 'Approvisionnement', description: 'Fourniture pour sites isolés et camps miniers' },
    { title: 'Gestion des Stocks', description: 'Produits alimentaires frais et secs' },
    { title: 'Logistique', description: 'Logistique et contrôle d\'inventaire' },
  ];

  const whyChoose = [
    'Personnalisation sur mesure',
    'Livraison rapide et fiable',
    'Prix compétitifs',
  ];

  return (
    <section id="supply-details" ref={sectionRef} className="section-padding bg-[#f8f9fa]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span 
            className={`section-label block mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            03 / PÔLE 3
          </span>
          <h2 
            className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Fourniture & Solutions d'Entreprise
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {categories.map((category, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f4b]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#d4af37] rounded-lg flex items-center justify-center">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-lg">{category.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-4 h-4 text-[#1e3c8d] flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Rations Section */}
        <div 
          className={`bg-white rounded-2xl shadow-lg p-8 mb-8 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#1e3c8d] rounded-lg flex items-center justify-center">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0f1f4b]">Fourniture de Rations & Logistique Alimentaire</h3>
              <p className="text-gray-500">Solutions complètes pour sites isolés</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-4 gap-4">
            {rations.map((item, index) => (
              <div key={index} className="bg-[#f8f9fa] rounded-lg p-4 text-center hover:bg-[#1e3c8d]/5 transition-colors">
                <p className="font-semibold text-[#0f1f4b] text-sm mb-1">{item.title}</p>
                <p className="text-xs text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose */}
        <div 
          className={`flex flex-wrap justify-center gap-4 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          {whyChoose.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-white rounded-full font-medium"
            >
              <CheckCircle className="w-5 h-5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Star icon component for values
function Star({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      fill="currentColor" 
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

// Commitments Section
function CommitmentsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const commitments = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Conformité Légale',
      description: 'Respect total des lois et réglementations en vigueur en RDC',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Respect des Délais',
      description: 'Engagement ferme sur les échéances contractuelles',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Personnel Qualifié',
      description: 'Équipes formées et certifiées pour chaque mission',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Solutions Adaptées',
      description: 'Réponses personnalisées aux besoins spécifiques',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Performance',
      description: 'Approche orientée résultats et satisfaction client',
    },
  ];

  const tags = [
    'Sur mesure',
    'Transparence totale',
    'Ponctualité garantie',
    'Expertise certifiée',
    'Excellence',
  ];

  return (
    <section id="commitments" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span 
            className={`section-label block mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            04 / NOS ENGAGEMENTS
          </span>
          <h2 
            className={`text-3xl sm:text-4xl font-bold text-[#0f1f4b] mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Nos Engagements
          </h2>
          <p 
            className={`text-lg text-[#d4af37] font-medium mb-6 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            Notre Promesse de Qualité
          </p>
          <p 
            className={`text-gray-600 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            W.I.S.E.CO s'engage à fournir des services d'excellence fondés sur l'intégrité, 
            la transparence et la performance. Nos engagements reflètent notre détermination 
            à créer des partenariats durables et mutuellement bénéfiques.
          </p>
        </div>

        {/* Commitments Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {commitments.map((commitment, index) => (
            <div 
              key={index}
              className={`bg-[#f8f9fa] rounded-xl p-6 text-center group hover:bg-[#1e3c8d] transition-all duration-300 cursor-default ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-[#1e3c8d]/10 rounded-full flex items-center justify-center text-[#1e3c8d] mx-auto mb-4 group-hover:bg-white/20 group-hover:text-white transition-all duration-300">
                {commitment.icon}
              </div>
              <h4 className="font-semibold text-[#0f1f4b] mb-2 group-hover:text-white transition-colors">
                {commitment.title}
              </h4>
              <p className="text-sm text-gray-500 group-hover:text-white/80 transition-colors">
                {commitment.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div 
          className={`flex flex-wrap justify-center gap-3 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          {tags.map((tag, index) => (
            <span 
              key={index}
              className="px-4 py-2 bg-[#d4af37]/10 text-[#d4af37] rounded-full text-sm font-medium hover:bg-[#d4af37] hover:text-white transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Message envoyé avec succès ! Nous vous contacterons bientôt.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'contact@wiseco.cd', href: 'mailto:contact@wiseco.cd' },
    { icon: <Phone className="w-5 h-5" />, label: 'Téléphone', value: '+243 858 913 191', href: 'tel:+243858913191' },
    { icon: <FileCheck className="w-5 h-5" />, label: 'RCCM', value: 'CD/LSHI/RCC/17-B-5254' },
    { icon: <Award className="w-5 h-5" />, label: 'NIF', value: 'A190808841G' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src="/images/contact-bg.jpg" 
          alt="" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f1f4b]/95 to-[#1e3c8d]/90" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-white">
            <span 
              className={`inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              05 / CONTACT
            </span>
            
            <h2 
              className={`text-3xl sm:text-4xl font-bold mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Contactez W.I.S.E.CO
            </h2>

            <p 
              className={`text-[#d4af37] font-medium mb-2 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              Winner Services Company
            </p>

            <p 
              className={`text-white/80 mb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Prêt à collaborer avec un partenaire de confiance pour vos projets en RDC ? 
              Contactez-nous dès aujourd'hui pour discuter de vos besoins.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-4 transition-all duration-600 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-[#d4af37]">
                    {info.icon}
                  </div>
                  <div>
                    <span className="text-white/60 text-sm block">{info.label}</span>
                    {info.href ? (
                      <a 
                        href={info.href} 
                        className="text-white font-medium hover:text-[#d4af37] transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-white font-medium">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div 
              className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <p className="text-lg italic text-white/90">
                "Votre succès est notre priorité. Ensemble, construisons l'avenir de votre entreprise en RDC."
              </p>
            </div>
          </div>

          {/* Form */}
          <div 
            className={`bg-white rounded-2xl shadow-2xl p-8 transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <h3 className="text-2xl font-bold text-[#0f1f4b] mb-6">Envoyez-nous un message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3c8d] focus:border-transparent transition-all outline-none"
                  placeholder="Votre nom"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3c8d] focus:border-transparent transition-all outline-none"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3c8d] focus:border-transparent transition-all outline-none"
                    placeholder="+243..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3c8d] focus:border-transparent transition-all outline-none"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="rh">Ressources Humaines</option>
                  <option value="industrial">Opérations Industrielles</option>
                  <option value="supply">Fourniture & Solutions</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3c8d] focus:border-transparent transition-all outline-none resize-none"
                  placeholder="Décrivez votre besoin..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Envoyer</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  const [showLegalDialog, setShowLegalDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState({ title: '', content: '' });

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openLegalDialog = (type: 'privacy' | 'terms') => {
    if (type === 'privacy') {
      setDialogContent({
        title: 'Politique de Confidentialité',
        content: 'Chez W.I.S.E.CO, nous respectons votre vie privée. Les informations collectées via notre formulaire de contact sont utilisées uniquement pour répondre à vos demandes et ne sont jamais partagées avec des tiers sans votre consentement explicite. Nous conservons vos données de manière sécurisée et conformément aux réglementations en vigueur en RDC.'
      });
    } else {
      setDialogContent({
        title: 'Conditions d\'Utilisation',
        content: 'En utilisant ce site web, vous acceptez nos conditions d\'utilisation. Le contenu de ce site est fourni à titre informatif et peut être modifié sans préavis. W.I.S.E.CO ne peut être tenu responsable des erreurs ou omissions dans le contenu. Tous les droits de propriété intellectuelle relatifs à ce site sont réservés.'
      });
    }
    setShowLegalDialog(true);
  };

  return (
    <footer className="bg-[#0f1f4b] text-white py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <div>
                <span className="font-bold text-lg block">W.I.S.E.CO</span>
                <span className="text-white/60 text-sm">Winner Services Company</span>
              </div>
            </div>
            <p className="text-white/70 text-sm max-w-md">
              Votre partenaire de confiance pour les services intégrés aux entreprises en 
              République Démocratique du Congo. Professionnalisme, fiabilité et excellence.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { label: 'Accueil', href: '#hero' },
                { label: 'Présentation', href: '#about' },
                { label: 'Services', href: '#activities' },
                { label: 'Contact', href: '#contact' },
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-white/70 hover:text-[#d4af37] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="mailto:contact@wiseco.cd" 
                  className="text-white/70 hover:text-[#d4af37] transition-colors text-sm flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  contact@wiseco.cd
                </a>
              </li>
              <li>
                <a 
                  href="tel:+243858913191" 
                  className="text-white/70 hover:text-[#d4af37] transition-colors text-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  +243 858 913 191
                </a>
              </li>
              <li className="text-white/70 text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Lubumbashi, RDC
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2026 Winner Services Company (W.I.S.E.CO). Tous droits réservés.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => openLegalDialog('privacy')}
              className="text-white/60 hover:text-[#d4af37] transition-colors text-sm flex items-center gap-1"
            >
              Politique de confidentialité
              <ExternalLink className="w-3 h-3" />
            </button>
            <button
              onClick={() => openLegalDialog('terms')}
              className="text-white/60 hover:text-[#d4af37] transition-colors text-sm flex items-center gap-1"
            >
              Conditions d'utilisation
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Legal Dialog */}
      <Dialog open={showLegalDialog} onOpenChange={setShowLegalDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{dialogContent.title}</DialogTitle>
            <DialogDescription className="text-gray-600 mt-4">
              {dialogContent.content}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <MissionVisionSection />
      <ActivitiesSection />
      <HRDetailsSection />
      <IndustrialSection />
      <SupplySection />
      <CommitmentsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
