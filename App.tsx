import React, { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Wrench, 
  ThermometerSnowflake, 
  Cable, 
  Cpu, 
  MapPin, 
  Phone, 
  Instagram, 
  Menu, 
  X,
  CheckCircle2,
  Zap,
  MessageCircle
} from 'lucide-react';
import { Logo } from './components/Logo';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ServiceItem } from './types';

// Data definitions
const SERVICES: ServiceItem[] = [
  {
    title: "Diagnóstico Especializado",
    description: "Identificamos o problema do seu console com precisão e rapidez.",
    icon: Wrench,
    color: 'blue'
  },
  {
    title: "Limpeza e Pasta Térmica",
    description: "Resolvemos superaquecimento e barulho excessivo com limpeza química e troca de pasta de alta performance.",
    icon: ThermometerSnowflake,
    color: 'red'
  },
  {
    title: "Reparo de HDMI",
    description: "Seu videogame liga mas não dá imagem? Trocamos o conector HDMI com solda profissional.",
    icon: Cable,
    color: 'green'
  },
  {
    title: "Conserto de Controles",
    description: "Drift no analógico, botões falhando ou problemas de bateria em controles PlayStation e Xbox.",
    icon: Gamepad2,
    color: 'blue'
  },
  {
    title: "Falha de Leitura",
    description: "Reparo ou troca do leitor de discos para você voltar a jogar seus jogos físicos.",
    icon: CheckCircle2,
    color: 'red'
  },
  {
    title: "Consoles que não ligam",
    description: "Reparo em placas e fontes para consoles mortos ou que desligam sozinhos.",
    icon: Zap,
    color: 'green'
  }
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for sticky header styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen flex flex-col bg-brand-darker text-slate-100 selection:bg-brand-blue selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-brand-darker/95 backdrop-blur-md border-b border-slate-800 py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <a href="#" className="transform transition-transform hover:scale-105">
            <Logo />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-brand-blue transition-colors">Início</a>
            <a href="#services" className="hover:text-brand-red transition-colors">Serviços</a>
            <a href="#about" className="hover:text-brand-green transition-colors">Sobre Nós</a>
            <a href="#contact" className="hover:text-brand-blue transition-colors">Contato</a>
            <a 
              href="https://wa.me/5511976820164" 
              className="bg-brand-blue hover:bg-blue-700 text-white px-6 py-2 rounded-full transition-all shadow-lg shadow-blue-900/20"
            >
              Falar no Zap
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden p-2 text-white">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-brand-darker border-b border-slate-800 p-4 flex flex-col gap-4 shadow-2xl">
            <a href="#home" onClick={toggleMenu} className="block p-2 hover:bg-slate-800 rounded text-center">Início</a>
            <a href="#services" onClick={toggleMenu} className="block p-2 hover:bg-slate-800 rounded text-center">Serviços</a>
            <a href="#about" onClick={toggleMenu} className="block p-2 hover:bg-slate-800 rounded text-center">Sobre Nós</a>
            <a href="#contact" onClick={toggleMenu} className="block p-2 hover:bg-slate-800 rounded text-center">Contato</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 flex items-center overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20">
           <div className="absolute top-10 left-10 w-72 h-72 bg-brand-blue rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
           <div className="absolute top-10 right-10 w-72 h-72 bg-brand-red rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
           <div className="absolute -bottom-10 left-1/2 w-72 h-72 bg-brand-green rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto text-center max-w-4xl">
          <div className="inline-block mb-4 px-4 py-1 rounded-full border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-sm font-semibold tracking-wider text-brand-blue">
            ESPECIALISTA EM CONSERTO DE VIDEOGAMES
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
            Seu Console <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-red to-brand-green">
              Novo de Novo
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Diagnóstico rápido e manutenção profissional para PlayStation, Xbox e Nintendo em Diadema e região ABC. 
            Transparência, preço justo e peças de qualidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://wa.me/5511976820164?text=Ol%C3%A1,%20preciso%20de%20um%20or%C3%A7amento%20para%20meu%20game" 
              target="_blank" 
              rel="noreferrer"
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-green-900/30"
            >
              <Instagram size={20} className="hidden" /> {/* Using whatsapp text link primarily */}
              <MessageCircle size={20} />
              Solicitar Orçamento
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-8 rounded-xl transition-all border border-slate-700"
            >
              Conhecer Serviços
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-brand-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Serviços</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-blue to-brand-red mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Trabalhamos com todas as marcas e modelos. De falhas simples a reparos complexos na placa mãe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <div 
                key={index} 
                className="group p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-brand-blue transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-slate-800 group-hover:bg-white transition-colors duration-300`}>
                  <service.icon 
                    size={32} 
                    className={`text-${service.color === 'blue' ? 'brand-blue' : service.color === 'red' ? 'brand-red' : 'green-600'} group-hover:scale-110 transition-transform duration-300`} 
                  />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Consoles (Logos strip visual) */}
      <section className="py-10 border-y border-slate-800 bg-brand-darker">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-widest text-slate-500 mb-6">Especialistas nas plataformas</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center font-black text-3xl md:text-4xl opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-blue-600">PlayStation</span>
            <span className="text-green-600">XBOX</span>
            <span className="text-red-600">Nintendo</span>
          </div>
        </div>
      </section>

      {/* About / Why Choose Us */}
      <section id="about" className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            {/* Abstract composition instead of generic stock photo */}
            <div className="relative w-full aspect-square max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-brand-dark rounded-3xl opacity-20 transform rotate-3"></div>
              <div className="absolute inset-0 bg-slate-800 rounded-3xl border border-slate-700 flex items-center justify-center overflow-hidden">
                 <Cpu size={180} className="text-slate-700 opacity-30" />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-darker to-transparent"></div>
                 <div className="absolute bottom-8 left-8 right-8">
                    <div className="text-5xl font-black text-white mb-2">100%</div>
                    <div className="text-sm uppercase tracking-wider text-brand-green font-bold">Transparência Garantida</div>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Por que escolher a <span className="text-brand-blue">Junior Games</span>?</h2>
            <p className="text-slate-300 mb-6 text-lg leading-relaxed">
              Somos apaixonados pelo universo gamer e entendemos a frustração de ficar sem seu console. 
              Por isso, nossa missão é oferecer um serviço rápido, honesto e de alta qualidade para Diadema e toda região do ABC.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-900/30 rounded-lg text-brand-blue">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Orçamento Transparente</h4>
                  <p className="text-slate-400 text-sm">Sem surpresas. Você aprova o serviço antes da execução.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-red-900/30 rounded-lg text-brand-red">
                  <Wrench size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Peças de Qualidade</h4>
                  <p className="text-slate-400 text-sm">Utilizamos componentes de primeira linha para garantir durabilidade.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-green-900/30 rounded-lg text-brand-green">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Localização Acessível</h4>
                  <p className="text-slate-400 text-sm">Fácil acesso em Canhema, Diadema. Atendemos todo o ABC.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section id="contact" className="py-20 bg-brand-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
             <h2 className="text-3xl md:text-4xl font-bold mb-4">Onde Estamos</h2>
             <p className="text-slate-400">Traga seu videogame para uma avaliação gratuita.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto bg-slate-900 p-6 rounded-3xl border border-slate-800">
            
            {/* Info Column */}
            <div className="flex flex-col justify-center space-y-8 p-4">
               <div>
                 <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                   <MapPin className="text-brand-red" /> Endereço
                 </h3>
                 <p className="text-slate-300">R. Santa Bárbara, 522 - Canhema</p>
                 <p className="text-slate-300">Diadema - SP, 09941-270</p>
               </div>

               <div>
                 <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                   <Phone className="text-brand-green" /> Contato
                 </h3>
                 <a href="tel:11976820164" className="text-slate-300 hover:text-white transition-colors block text-lg font-mono">
                   (11) 97682-0164
                 </a>
                 <div className="flex gap-4 mt-4">
                    <a 
                      href="https://www.instagram.com/_junior_games/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-pink-600 p-3 rounded-lg hover:bg-pink-700 transition-colors text-white"
                    >
                      <Instagram size={24} />
                    </a>
                    <a 
                      href="https://wa.me/5511976820164" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-green-600 p-3 rounded-lg hover:bg-green-700 transition-colors text-white"
                    >
                      <MessageCircle size={24} />
                    </a>
                 </div>
               </div>
            </div>

            {/* Map Column */}
            <div className="h-80 lg:h-full w-full rounded-2xl overflow-hidden border border-slate-700 relative">
              <iframe 
                title="Localização Junior Games"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.658641740697!2d-46.6097!3d-23.6771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce449a4e07761b%3A0x123456789abcdef!2sR.%20Santa%20B%C3%A1rbara%2C%20522%20-%20Canhema%2C%20Diadema%20-%20SP%2C%2009941-270!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-black border-t border-slate-900 text-slate-500 text-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo className="scale-75 origin-left" />
          
          <div className="text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Junior Games. Todos os direitos reservados.</p>
            <p className="mt-2 text-xs">
              Especialistas em manutenção de PlayStation 4, PlayStation 5, Xbox One, Xbox Series S/X e Nintendo Switch.
            </p>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}

export default App;