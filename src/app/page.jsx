"use client";
import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    // Slider functionality
    const slider = document.querySelector('.depoimentos-slider');
    const slides = document.querySelectorAll('.depoimento-card');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;

    function updateSlider() {
      if (slider) {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
      }
      
      dots.forEach((dot, index) => {
        if (index === currentSlide) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlider();
    }

    function prevSlide() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateSlider();
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', nextSlide);
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', prevSlide);
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentSlide = index;
        updateSlider();
      });
    });

    // Auto-play slider
    setInterval(nextSlide, 5000);

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      });
    });

    // Add animation on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Apply animation to elements
    document.querySelectorAll('.service-box, .diferencial-item, .case-card, .blog-card, .sobre-rafael-highlight').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(el);
    });

    // Header scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      const header = document.querySelector('header');
      
      if (header) {
        if (currentScroll > 100) {
          header.style.background = 'rgba(10, 10, 10, 0.6)';
          header.style.backdropFilter = 'blur(20px)';
        } else {
          header.style.background = 'rgba(10, 10, 10, 0.5)';
        }
      }
      
      lastScroll = currentScroll;
    });

    // Parallax effect for orbs - REDUZIDO
    window.addEventListener('mousemove', (e) => {
      const orbs = document.querySelectorAll('.orb');
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      orbs.forEach((orb, index) => {
        // Reduzido drasticamente o movimento (de 20px para 5px máximo)
        const speed = (index + 1) * 5; // Era 20px, agora 5px
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    });
  }, []);

  return (
    <>
      {/* Animated Background */}
      <div className="bg-animation"></div>
      <div className="floating-orbs">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>
        <div className="orb orb4"></div>
        <div className="orb orb5"></div>
      </div>

      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header>
        <div className="container">
          <div className="header-container">
            <a href="#" className="logo">Avezzú</a>
            <nav>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#quem-somos">Quem Somos</a></li>
                <li><a href="#rafael">Sobre Rafael</a></li>
                <li><a href="#cases">Cases</a></li>
                <li><a href="#blog">Blog/Conteúdos</a></li>
                <li><a href="#contato">Contato</a></li>
                <li><a href="#contato" className="btn-header">Fale com um especialista</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-container">
            <div className="hero-content fade-in-up">
              <h1>Especialistas em <span className="gradient-text">Tráfego Pago</span> e <span className="gradient-text">Marketing de Dados</span> para negócios B2B</h1>
              <p>Maximize o ROI da sua empresa com estratégias personalizadas de marketing digital. Combinamos tecnologia de ponta e análise de dados para entregar resultados consistentes e mensuráveis.</p>
              <div className="stat">
                <div className="stat-number">+6</div>
                <div className="stat-text">anos de experiência com ROI comprovado</div>
              </div>
              <a href="#contato" className="btn-header">Solicitar proposta</a>
            </div>
            <div className="hero-image fade-in-up">
              <div className="hero-image-wrapper">
                <img src="https://picsum.photos/seed/marketingdigital/600/500.jpg" alt="Marketing Digital" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section id="servicos" className="service-areas">
        <div className="container">
          <div className="service-areas-container">
            <div className="service-box">
              <div className="service-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3>Tráfego Pago</h3>
            </div>
            <div className="service-box">
              <div className="service-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Consultoria em Marketing</h3>
            </div>
            <div className="service-box">
              <div className="service-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>Business Intelligence</h3>
            </div>
            <div className="service-box">
              <div className="service-icon">
                <i className="fas fa-plug"></i>
              </div>
              <h3>Integrações & Automação</h3>
            </div>
            <div className="service-box">
              <div className="service-icon">
                <i className="fas fa-filter"></i>
              </div>
              <h3>Modelagem MMM</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section id="quem-somos" className="diferenciais">
        <div className="container">
          <div className="diferenciais-container">
            <div>
              <h2 className="diferenciais-title">Diferenciais da Avezzú</h2>
              <p className="diferenciais-intro">A Avezzú nasceu para entregar resultados através de dados e performance. Nossa abordagem combina tecnologia avançada, expertise em marketing digital e foco total nos objetivos de negócio dos nossos clientes.</p>
            </div>
            <div className="diferenciais-grid">
              <div className="diferencial-item">
                <div className="diferencial-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="diferencial-content">
                  <h3>Atendimento humanizado</h3>
                  <p>Cremos em relacionamentos próximos com nossos clientes. Você terá um especialista dedicado para entender suas necessidades e acompanhar os resultados de perto.</p>
                </div>
              </div>
              <div className="diferencial-item">
                <div className="diferencial-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <div className="diferencial-content">
                  <h3>Resultados comprovados</h3>
                  <p>Nossos cases de sucesso falam por si só. Alcançamos em média <span className="gradient-text">300% de ROI</span> para nossos clientes através de estratégias personalizadas e otimizadas.</p>
                </div>
              </div>
              <div className="diferencial-item">
                <div className="diferencial-icon">
                  <i className="fas fa-certificate"></i>
                </div>
                <div className="diferencial-content">
                  <h3>Expertise certificada</h3>
                  <p>Nossa equipe possui certificações Google e Meta, além de dominar as ferramentas mais avançadas de inteligência de dados para extrair insights valiosos.</p>
                </div>
              </div>
            </div>
            <a href="#contato" className="btn-diferenciais">Fale com especialista</a>
          </div>
        </div>
      </section>

      {/* Sobre Rafael Section */}
      <section id="rafael" className="sobre-rafael">
        <div className="container">
          <div className="sobre-rafael-container">
            <div className="sobre-rafael-content">
              <h2>Conheça Rafael Avezzú</h2>
              <p>Com mais de 5 anos de experiência no universo do marketing digital e tráfego pago, Rafael Avezzù é um especialista apaixonado por resultados. Sua jornada começou em 2019, quando ingressou em um grupo de empresas de e-commerce, onde rapidamente se destacou por sua capacidade de aprender e aplicar estratégias de forma eficaz.</p>
              <p>Em pouco tempo, foi responsável pela gestão de um orçamento mensal de mais de R$ 600 mil em campanhas publicitárias. Após essa experiência, Rafael passou a integrar a V4 Company, onde trabalhou por 1 ano aprimorando ainda mais suas habilidades e expandindo seu conhecimento em diversas áreas do marketing digital.</p>
              <p>Posteriormente, atuou por mais de dois anos na Cassol, onde teve a oportunidade de aplicar seu conhecimento técnico em projetos digitais de maior escala, lidando com múltiplas plataformas e equipes.</p>
              <div className="sobre-rafael-highlights">
                <div className="sobre-rafael-highlight">
                  <div className="sobre-rafael-highlight-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="sobre-rafael-highlight-text">
                    Engenheiro mecânico formado pela UFSC
                  </div>
                </div>
                <div className="sobre-rafael-highlight">
                  <div className="sobre-rafael-highlight-icon">
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <div className="sobre-rafael-highlight-text">
                    Especialista em Marketing Mix Modeling (MMM)
                  </div>
                </div>
                <div className="sobre-rafael-highlight">
                  <div className="sobre-rafael-highlight-icon">
                    <i className="fas fa-award"></i>
                  </div>
                  <div className="sobre-rafael-highlight-text">
                    Certificações do Google e Meta
                  </div>
                </div>
                <div className="sobre-rafael-highlight">
                  <div className="sobre-rafael-highlight-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="sobre-rafael-highlight-text">
                    Líder da Avezzú Marketing
                  </div>
                </div>
              </div>
            </div>
            <div className="sobre-rafael-image">
              <div className="sobre-rafael-image-wrapper">
                <img src="https://picsum.photos/seed/rafaelavezzu/500/600.jpg" alt="Rafael Avezzú" />
              </div>
              <div className="sobre-rafael-badge">
                +5 anos de experiência
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="depoimentos">
        <div className="container">
          <h2 className="section-title">Com a palavra, nossos clientes</h2>
          <div className="depoimentos-container">
            <div className="depoimentos-slider">
              <div className="depoimento-card">
                <div className="depoimento-avatar">
                  <img src="https://picsum.photos/seed/cliente1/150/150.jpg" alt="Cliente" />
                </div>
                <p className="depoimento-text">"A Avezzú transformou completamente nossa estratégia de marketing digital. Em apenas 3 meses, nosso ROI aumentou 250% e conseguimos escalar nossas vendas de forma sustentável."</p>
                <div className="depoimento-author">João Silva</div>
                <div className="depoimento-company">CEO, TechStore</div>
              </div>
              <div className="depoimento-card">
                <div className="depoimento-avatar">
                  <img src="https://picsum.photos/seed/cliente2/150/150.jpg" alt="Cliente" />
                </div>
                <p className="depoimento-text">"O profissionalismo e expertise da equipe da Avezzú são impressionantes. Eles não apenas entregam resultados, mas nos ajudam a entender o porquê por trás de cada decisão."</p>
                <div className="depoimento-author">Maria Santos</div>
                <div className="depoimento-company">Diretora de Marketing, Fashion Brand</div>
              </div>
              <div className="depoimento-card">
                <div className="depoimento-avatar">
                  <img src="https://picsum.photos/seed/cliente3/150/150.jpg" alt="Cliente" />
                </div>
                <p className="depoimento-text">"Os dashboards criados pela equipe nos deram total visibilidade sobre o desempenho de nossas campanhas. Conseguimos otimizar investimentos e maximizar resultados."</p>
                <div className="depoimento-author">Pedro Oliveira</div>
                <div className="depoimento-company">CFO, SaaS Company</div>
              </div>
            </div>
            <div className="slider-arrow slider-prev">
              <i className="fas fa-chevron-left"></i>
            </div>
            <div className="slider-arrow slider-next">
              <i className="fas fa-chevron-right"></i>
            </div>
            <div className="slider-controls">
              <div className="slider-dot active"></div>
              <div className="slider-dot"></div>
              <div className="slider-dot"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section id="cases" className="cases">
        <div className="container">
          <h2 className="section-title">Cases / Portfólio</h2>
          <div className="cases-container">
            <div className="case-card">
              <div className="case-image">
                <img src="https://picsum.photos/seed/case1/400/300.jpg" alt="Case" />
              </div>
              <div className="case-content">
                <h3>E-commerce de Moda</h3>
                <p>Desafio: Aumentar conversões e reduzir CPA em campanhas de tráfego pago para um e-commerce de moda feminina.</p>
                <p className="case-result">Resultado: <span className="gradient-text">420% de ROI</span> em 6 meses</p>
                <a href="#" className="btn-case">Saiba mais</a>
              </div>
            </div>
            <div className="case-card">
              <div className="case-image">
                <img src="https://picsum.photos/seed/case2/400/300.jpg" alt="Case" />
              </div>
              <div className="case-content">
                <h3>Software B2B</h3>
                <p>Desafio: Gerar leads qualificados para uma empresa de software B2B com ciclo de venda complexo.</p>
                <p className="case-result">Resultado: <span className="gradient-text">280% de aumento</span> em leads qualificados</p>
                <a href="#" className="btn-case">Saiba mais</a>
              </div>
            </div>
            <div className="case-card">
              <div className="case-image">
                <img src="https://picsum.photos/seed/case3/400/300.jpg" alt="Case" />
              </div>
              <div className="case-content">
                <h3>Indústria de Alimentos</h3>
                <p>Desafio: Implementar dashboard de BI para análise de performance de múltiplos canais de marketing.</p>
                <p className="case-result">Resultado: <span className="gradient-text">Redução de 40%</span> no tempo de análise</p>
                <a href="#" className="btn-case">Saiba mais</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clientes Section */}
      <section className="clientes">
        <div className="container">
          <div className="clientes-container">
            <h2 className="section-title">Quem já confia na Avezzú</h2>
            <div className="clientes-slider">
              <div className="cliente-logo">
                <img src="https://picsum.photos/seed/logo1/200/100.jpg" alt="Cliente" />
              </div>
              <div className="cliente-logo">
                <img src="https://picsum.photos/seed/logo2/200/100.jpg" alt="Cliente" />
              </div>
              <div className="cliente-logo">
                <img src="https://picsum.photos/seed/logo3/200/100.jpg" alt="Cliente" />
              </div>
              <div className="cliente-logo">
                <img src="https://picsum.photos/seed/logo4/200/100.jpg" alt="Cliente" />
              </div>
              <div className="cliente-logo">
                <img src="https://picsum.photos/seed/logo5/200/100.jpg" alt="Cliente" />
              </div>
              <div className="cliente-logo">
                <img src="https://picsum.photos/seed/logo6/200/100.jpg" alt="Cliente" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-container">
            <h2>Preparado para chover leads?</h2>
            <p>Descubra como nossas estratégias de tráfego pago e marketing de dados podem transformar seus resultados. Solicite uma análise gratuita do seu negócio.</p>
            <a href="#contato" className="btn-cta">Saiba mais</a>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="blog">
        <div className="container">
          <h2 className="section-title">Conteúdos Avezzú</h2>
          <div className="blog-container">
            <div className="blog-card">
              <div className="blog-image">
                <img src="https://picsum.photos/seed/blog1/400/300.jpg" alt="Blog" />
              </div>
              <div className="blog-content">
                <div className="blog-tag">Tráfego Pago</div>
                <h3>Como otimizar campanhas no Google Ads em 2023</h3>
                <p>Descubra as estratégias mais eficazes para maximizar o ROI das suas campanhas de tráfego pago neste guia completo.</p>
                <a href="#" className="btn-blog">Leia mais</a>
              </div>
            </div>
            <div className="blog-card">
              <div className="blog-image">
                <img src="https://picsum.photos/seed/blog2/400/300.jpg" alt="Blog" />
              </div>
              <div className="blog-content">
                <div className="blog-tag">Business Intelligence</div>
                <h3>Métricas essenciais para analisar performance de marketing</h3>
                <p>Aprenda a identificar e acompanhar os KPIs mais importantes para medir o sucesso das suas estratégias de marketing digital.</p>
                <a href="#" className="btn-blog">Leia mais</a>
              </div>
            </div>
            <div className="blog-card">
              <div className="blog-image">
                <img src="https://picsum.photos/seed/blog3/400/300.jpg" alt="Blog" />
              </div>
              <div className="blog-content">
                <div className="blog-tag">Automação</div>
                <h3>Ferramentas de automação que vão revolucionar seu marketing</h3>
                <p>Conheça as principais soluções de automação de marketing que podem escalar seus resultados e otimizar processos.</p>
                <a href="#" className="btn-blog">Leia mais</a>
              </div>
            </div>
          </div>
          <div className="blog-footer">
            <a href="#" className="btn-all-posts">Veja todos</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato">
        <div className="container">
          <div className="footer-container">
            <div className="footer-col">
              <h3>Endereço</h3>
              <p>Av. Paulista, 1000<br />
              Bela Vista, São Paulo - SP<br />
              CEP: 01310-100</p>
            </div>
            <div className="footer-col">
              <h3>Horário de Atendimento</h3>
              <p>Segunda a Sexta: 9h às 18h<br />
              Sábado: 9h às 13h</p>
            </div>
            <div className="footer-col">
              <h3>Contato</h3>
              <p><i className="fas fa-phone"></i> (11) 3456-7890</p>
              <p><i className="fab fa-whatsapp"></i> (11) 98765-4321</p>
              <p><i className="fas fa-envelope"></i> contato@avezzu.com.br</p>
            </div>
            <div className="footer-col">
              <h3>Menu</h3>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#quem-somos">Quem Somos</a></li>
                <li><a href="#rafael">Sobre Rafael</a></li>
                <li><a href="#cases">Cases</a></li>
                <li><a href="#blog">Blog/Conteúdos</a></li>
                <li><a href="#contato">Contato</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2023 Avezzú Marketing Digital. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a href="https://wa.me/5511987654321?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20Avezzú" target="_blank" className="whatsapp-float">
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}