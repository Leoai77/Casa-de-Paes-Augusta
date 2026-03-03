/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Croissant, 
  CakeSlice, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  Menu, 
  X, 
  ChevronRight,
  Star
} from 'lucide-react';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Cardápio', href: '#cardapio' },
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 selection:bg-amber-200 selection:text-amber-900">
      {/* Navigation */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img 
              src="https://i.ibb.co/BK6YmVPK/d18336d6-d802-4579-b605-86a8ae905004.png" 
              alt="Logo Casa de Pães Augusta" 
              className="w-10 h-10 rounded-full border-2 border-white/20"
              referrerPolicy="no-referrer"
            />
            <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-stone-900' : 'text-white drop-shadow-md'}`}>
              Casa de Pães Augusta
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-amber-500 ${
                  isScrolled ? 'text-stone-600' : 'text-stone-100 drop-shadow-sm'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contato"
              className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-lg shadow-amber-600/20"
            >
              Fazer Encomenda
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className={`w-6 h-6 ${isScrolled ? 'text-stone-900' : 'text-white'}`} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-stone-50 md:hidden flex flex-col"
          >
            <div className="p-4 flex justify-end">
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-stone-500 hover:text-stone-900 bg-stone-200/50 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-8 pt-12">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-serif text-stone-800"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contato"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 bg-amber-600 text-white px-8 py-3 rounded-full text-lg font-medium"
              >
                Fazer Encomenda
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
            alt="Pães frescos saindo do forno" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.span variants={fadeIn} className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-300 text-sm font-medium mb-6 backdrop-blur-sm border border-amber-500/30">
              Tradição & Qualidade
            </motion.span>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
              O sabor que <br/><span className="text-amber-400">desperta</span> o seu dia.
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-stone-200 mb-10 max-w-lg leading-relaxed">
              Pães quentinhos a toda hora, confeitaria fina e aquele café especial que você merece. A sua padaria de confiança.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <a href="#especialidades" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2 shadow-lg shadow-amber-600/30">
                Ver Especialidades <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#contato" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-8 py-4 rounded-full font-medium transition-all">
                Como Chegar
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features / Specialties */}
      <section id="especialidades" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">Nossas Especialidades</h2>
            <p className="text-stone-600 text-lg">Feito com amor, ingredientes selecionados e receitas de família que passam de geração em geração.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Croissant className="w-10 h-10 text-amber-600" />,
                title: 'Padaria Artesanal',
                desc: 'Pão francês crocante, pães de fermentação natural, baguetes e muito mais, saindo do forno o dia todo.'
              },
              {
                icon: <CakeSlice className="w-10 h-10 text-amber-600" />,
                title: 'Confeitaria Fina',
                desc: 'Bolos decorados, tortas doces, sonhos recheados e sobremesas irresistíveis para adoçar seu dia.'
              },
              {
                icon: <Coffee className="w-10 h-10 text-amber-600" />,
                title: 'Cafeteria & Lanches',
                desc: 'Café expresso perfeito, cappuccinos cremosos, salgados fritos na hora e lanches na chapa.'
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.5 }}
                className="bg-stone-50 rounded-3xl p-8 border border-stone-100 hover:shadow-xl hover:shadow-stone-200/50 transition-all group"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">{feature.title}</h3>
                <p className="text-stone-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* iFood Promo Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative border border-red-100">
            {/* Decorative elements */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white/50 to-transparent"></div>
            
            <div className="md:w-1/2 relative z-10 order-2 md:order-1">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block py-1 px-3 rounded-full bg-red-100 text-red-600 text-sm font-bold mb-4"
              >
                Novidade
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-6"
              >
                Levamos até você!
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-stone-600 mb-8"
              >
                Agora você encontra a <strong className="text-red-600">Casa de Pães Augusta no iFood</strong>. 
                Peça seus pães, doces e salgados favoritos com todo conforto e rapidez.
              </motion.p>
              <motion.a 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                href="https://www.ifood.com.br" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-lg shadow-red-600/20 hover:shadow-red-600/30 hover:-translate-y-1"
              >
                Pedir no iFood <ChevronRight className="w-5 h-5" />
              </motion.a>
            </div>

            <div className="md:w-1/2 relative z-10 flex justify-center order-1 md:order-2">
              <motion.div
                initial={{ opacity: 0, rotate: 3, scale: 0.9 }}
                whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring" }}
                className="relative"
              >
                <div className="absolute inset-0 bg-stone-900/5 transform rotate-3 rounded-2xl translate-y-2 translate-x-2"></div>
                <img 
                  src="https://instagram.fcgh23-1.fna.fbcdn.net/v/t51.82787-15/640883106_18566731504022594_659417438441762614_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=MzQyMjk2MDI2Mzc4NTYzNTc1Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=fjyezaCvswUQ7kNvwE8e3v5&_nc_oc=AdkNlndFpWyz2Qj2K7WXViq3Bi8cNQWRrt1BpOw0Haa-9EjpKX5qS_fgUu4_8Vqk4mPd6k91x39ypsxf1epC0r4M&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcgh23-1.fna&_nc_gid=dPa3_t0jMobbsoo97X6PDQ&_nc_ss=8&oh=00_AfxQtT7L15Qk85gCUhwftv6Cj87dbQDNeYh05MUx8vOUpQ&oe=69AB5439" 
                  alt="Estamos no iFood" 
                  className="relative rounded-2xl shadow-2xl max-w-xs md:max-w-sm w-full object-cover border-4 border-white"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <MenuSection />

      {/* Image Gallery / Products */}
      <section className="py-12 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <img src="https://lh3.googleusercontent.com/p/AF1QipNOgV3uRTwNnjFNOEvnA09Z43sAmIBg5zEXlKyR=s508-k-no" alt="Nossos doces especiais" className="w-full h-64 object-cover rounded-2xl" referrerPolicy="no-referrer" />
            <img src="https://lh3.googleusercontent.com/p/AF1QipMPZQU1BWuJ9bDWnsUc91xi7n1_gK65VUcntvJl=s1024-v1" alt="Interior da Padaria Casa de Pães Augusta" className="w-full h-64 object-cover rounded-2xl lg:col-span-2" referrerPolicy="no-referrer" />
            <img src="https://lh3.googleusercontent.com/p/AF1QipPJssBzx1qdoo9E7mfCpzIO-dEhSk29mjt-4xUW=w203-h270-k-no" alt="Delícias da confeitaria" className="w-full h-64 object-cover rounded-2xl" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -inset-4 bg-amber-100 rounded-[3rem] transform -rotate-3 -z-10"></div>
              <img 
                src="https://lh3.googleusercontent.com/p/AF1QipO-dcghzofYT-YzfP80ozTjSeaUWgTY7F8tspzO=w800" 
                alt="Fachada da Padaria Casa de Pães Augusta" 
                className="w-full max-h-[600px] object-cover rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-stone-100">
                <div className="flex items-center gap-4">
                  <div className="text-amber-500 flex">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <span className="font-bold text-stone-900">4.8/5</span>
                </div>
                <p className="text-sm text-stone-500 mt-1">Avaliações no Google</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">
                Nossa História de Sabor
              </h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                A <strong className="text-stone-900">Padaria Casa de Pães Augusta</strong> nasceu do sonho de oferecer produtos de altíssima qualidade para a nossa vizinhança. Somos mais que uma padaria, somos um ponto de encontro.
              </p>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Nossos padeiros e confeiteiros trabalham diariamente de madrugada para garantir que, ao abrir as portas, o cheirinho de pão quente invada a rua e traga alegria para o seu café da manhã.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Ingredientes frescos e selecionados',
                  'Fornadas a cada hora',
                  'Ambiente familiar e acolhedor',
                  'Atendimento com sorriso no rosto'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-stone-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Contact & Location */}
      <section id="contato" className="py-24 bg-stone-900 text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8">Venha nos visitar</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Endereço</h4>
                    <p className="leading-relaxed">
                      Padaria Casa de Pães Augusta<br />
                      São Paulo, SP
                    </p>
                    <a href="https://www.google.com.br/maps/place/Padaria+Casa+de+P%C3%A3es+Augusta/@-23.4689914,-46.6631055,17z" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 text-sm font-medium mt-2 inline-block">
                      Ver no Google Maps &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Horário de Funcionamento</h4>
                    <p>Segunda a Sábado: 06:00 às 22:00</p>
                    <p>Domingos e Feriados: 06:30 às 21:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Contato & Encomendas</h4>
                    <p>(11) 91329-1693</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-stone-800 rounded-3xl p-2 overflow-hidden h-[400px] lg:h-auto min-h-[400px] relative">
              {/* Placeholder for Map - In a real app we'd use an iframe or Google Maps API */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.851965039235!2d-46.66561122374635!3d-23.46880215808752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef700235e57ad%3A0xf8d15039cb6b0f9d!2sPadaria%20Casa%20de%20P%C3%A3es%20Augusta!5e0!3m2!1spt-BR!2sbr!4v1709320000000!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa de localização da Padaria Casa de Pães Augusta"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img 
              src="https://i.ibb.co/BK6YmVPK/d18336d6-d802-4579-b605-86a8ae905004.png" 
              alt="Logo Casa de Pães Augusta" 
              className="w-8 h-8 rounded-full border border-stone-700"
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-serif font-bold text-white">Casa de Pães Augusta</span>
          </div>
          
          <p className="text-stone-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Padaria Casa de Pães Augusta. Todos os direitos reservados.
          </p>

          <div className="flex gap-4">
            <a href="https://www.instagram.com/casadepaesaugusta/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-400 hover:text-white hover:bg-amber-600 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-400 hover:text-white hover:bg-amber-600 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://api.whatsapp.com/send?phone=5511913291693" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Fale conosco no WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
}

