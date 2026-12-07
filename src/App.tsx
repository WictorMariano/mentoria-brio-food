import { useEffect, type ComponentType, type ReactNode } from 'react'
import {
  ArrowRight, BarChart3, Bike, Bot, BriefcaseBusiness, Calculator, Camera, Clapperboard,
  Check, CheckCircle2, CircleX, Compass, Heart, ImagePlus, Leaf, Lightbulb, Link2, Lock, MapPin,
  MessageCircle, QrCode, Repeat2, Search, Share2, ShoppingBag, Smartphone,
  Sparkles, Star, Store, Target, TrendingUp, Users, Video, Wrench, X, type LucideProps,
} from 'lucide-react'
import {
  benefits, calls, deliverables, idealBusinesses, menuDeliverySteps, siteConfig, type IconName,
} from './data/content'
import { HeroPhotoMarquee } from './components/HeroPhotoMarquee'
import { DeliverableImageCarousel } from './components/DeliverableImageCarousel'
import { BaseEpicaFeatures } from './components/BaseEpicaFeatures'
import './App.css'

const icons: Record<IconName, ComponentType<LucideProps>> = {
  users: Users,
  chart: BarChart3,
  sparkles: Sparkles,
  trending: TrendingUp,
  bot: Bot,
  video: Video,
  shoppingBag: ShoppingBag,
  mapPin: MapPin,
  compass: Compass,
  heart: Heart,
  message: MessageCircle,
  search: Search,
  store: Store,
  repeat: Repeat2,
  check: Check,
}

function SectionHeading({
  eyebrow, title, description, light = false, center = false,
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
  center?: boolean
}) {
  return (
    <div className={`section-heading reveal ${light ? 'section-heading--light' : ''} ${center ? 'section-heading--center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function CtaLink({
  children, variant = 'primary', className = '', href = siteConfig.checkoutUrl,
}: {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'light'
  className?: string
  href?: string
}) {
  return (
    <a className={`button button--${variant} ${className}`} href={href}>
      <span>{children}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  )
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    elements.forEach((element) => observer.observe(element))

    const fallback = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add('is-visible'))
    }, 1200)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <div className="site-shell">
      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-shell">
            <div className="hero-copy">
              <a href="#inicio" className="hero-brand" aria-label="BrioFood: início">
                <img src="/briofood-logo-simples.png" alt="BrioFood" />
              </a>
              <p className="hero-kicker">Comunidade e mentoria para negócios locais alimentícios</p>
              <h1>
                Transforme seu <em>negócio alimentício</em> em uma{' '}
                <em>marca local forte</em> e <strong>lucre mais</strong>.
              </h1>
              <p className="hero-lead">
                Comece pela comunidade a partir de R$&nbsp;35/mês ou entre na mentoria
                ao vivo, com consultoria dedicada ao seu negócio em um grupo seleto de
                empreendedores. Um só método, no ritmo que você escolher.
              </p>
              <div className="hero-actions">
                <CtaLink>Ver planos e entrar</CtaLink>
                <a className="button button--secondary" href="#planos">
                  <span>Comparar opções</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-badges">
                <span className="pill pill--green"><span className="pulse" />Comunidade acessível</span>
                <span className="pill">Aulas gravadas</span>
                <span className="pill">Mentoria ao vivo</span>
                <span className="pill">Hotseat personalizado</span>
                <span className="pill">Suporte da equipe</span>
              </div>

              <div className="hero-marquee-mobile">
                <HeroPhotoMarquee />
              </div>
            </div>

            <div className="hero-visual-desktop">
              <HeroPhotoMarquee className="hero-photo-marquee--fill" />
            </div>
          </div>

          <div className="business-marquee" aria-label="Negócios atendidos pela BrioFood">
            <div className="marquee-track">
              {[...idealBusinesses, ...idealBusinesses].map((item, index) => (
                <span key={`${item}-${index}`}><Leaf size={13} fill="currentColor" />{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="problem-section" id="reconhecimento">
          <div className="problem-backdrop" aria-hidden="true">
            <img src="/images/problem-backdrop.png" alt="" />
        </div>
          <div className="container problem-wrap">
            <div className="problem-header reveal">
              <span className="problem-kicker">Se Você Se Reconhece Nisso</span>
              <h2>
                Seu negócio não precisa de mais improviso.{' '}
                <em>Precisa de direção.</em>
              </h2>
              <p>
                A BrioFood foi criada para donos de negócios locais alimentícios que
                querem sair do achismo e construir uma marca desejada, com método,
                conteúdo e execução, no ritmo e no investimento certos para você.
              </p>
            </div>

            <div className="problem-cards reveal">
              <article className="problem-card problem-card--pain">
                <span className="problem-card__label">Realidade de muitos negócios locais</span>
                <h3>O que costuma travar o crescimento</h3>
                <ul>
                  {[
                    {
                      icon: Smartphone,
                      title: 'Você posta todo dia… e quase não gera venda?',
                      text: 'Sua comunicação aparece, mas não cria desejo nem movimento.',
                    },
                    {
                      icon: Bike,
                      title: 'Depende demais do iFood ou do boca a boca?',
                      text: 'Seu negócio fica vulnerável e sem controle sobre a demanda.',
                    },
                    {
                      icon: Lightbulb,
                      title: 'Não sabe o que lançar, nem como lançar?',
                      text: 'Novidades saem sem estratégia, sem campanha e sem resultado.',
                    },
                    {
                      icon: Star,
                      title: 'Tem um ótimo produto, mas pouca gente conhece?',
                      text: 'Qualidade sozinha não basta se a marca não é lembrada.',
                    },
                    {
                      icon: BarChart3,
                      title: 'Não sabe quanto realmente lucra em cada item?',
                      text: 'Você vende, fatura… e ainda assim não enxerga a margem.',
                    },
                    {
                      icon: Users,
                      title: 'Ainda não tem comunidade, recorrência nem buzz local?',
                      text: 'Clientes passam, mas não voltam nem indicam com força.',
                    },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <li key={item.title}>
                        <span><Icon size={18} /></span>
                        <div>
                          <strong>{item.title}</strong>
                          <p>{item.text}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </article>

              <article className="problem-card problem-card--solution">
                <span className="problem-card__label">Com a BrioFood, você tem</span>
                <h3>Estratégia prática para transformar o seu negócio</h3>
                <p className="problem-card__lead">
                  Eu passei anos estudando e aplicando marketing na vida real,
                  observando o que funciona nas grandes operações e validando cada
                  decisão no meu próprio negócio, a Tazzina. Foi assim que desenvolvi
                  uma estratégia feita para negócios locais alimentícios.
                </p>
                <p className="problem-card__promise">
                  Você pode começar pela comunidade, com conteúdo gravado e preço acessível,
                  ou acelerar na mentoria ao vivo. A mesma base que já gerou
                  crescimento de <strong>3x a 10x</strong> em negócios locais.
                </p>
                <div className="problem-pillars">
                  {[
                    { icon: Target, title: 'Mais clareza', text: 'Saiba o que priorizar agora.' },
                    { icon: TrendingUp, title: 'Mais intenção', text: 'Conteúdo e oferta que vendem.' },
                    { icon: Users, title: 'Mais resultado', text: 'Movimento, margem e marca.' },
                  ].map((pillar) => {
                    const Icon = pillar.icon
                    return (
                      <div key={pillar.title}>
                        <Icon size={20} />
                        <strong>{pillar.title}</strong>
                        <p>{pillar.text}</p>
                      </div>
                    )
                  })}
                </div>
                <CtaLink className="problem-card__cta">Quero escolher meu caminho</CtaLink>
                <small className="problem-card__foot">Comunidade acessível ou mentoria ao vivo. Você decide.</small>
              </article>
            </div>
          </div>
        </section>

        <section className="method-section section-pad" id="metodo">
          <div className="container method-shell reveal">
            <div className="method-copy">
              <div className="method-live-badge" aria-hidden="true">
                <span className="method-live-badge__pulse" />
                <span className="method-live-badge__dot" />
                Comunidade · mentoria ao vivo
              </div>
              <span className="eyebrow">Meu método à sua disposição</span>
              <h2>
                O <em>simples bem feito</em> ainda funciona.
                Agora você escolhe <strong>como</strong> aplicar.
              </h2>
              <p className="method-lead">
                Na comunidade, você aprende com aulas gravadas e experiências reais.
                Na mentoria, aprofunda ao vivo com hotseat e estratégia no seu negócio.
              </p>

              <div className="method-visual-pair" aria-hidden="true">
                <div className="method-live-stage">
                  <div className="method-live-stage__rings">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="method-live-stage__card">
                    <div className="method-live-stage__top">
                      <span className="method-live-stage__live">
                        <i />
                        LIVE
                      </span>
                      <span>Mentoria BrioFood</span>
                    </div>
                    <div className="method-live-stage__body">
                      <Video size={28} />
                      <strong>Hotseat ao vivo</strong>
                      <small>Mentoria · estratégia no seu negócio</small>
                    </div>
                    <div className="method-live-stage__people">
                      <span />
                      <span />
                      <span />
                      <span />
                      <em>+ comunidade gravada</em>
                    </div>
                  </div>
                </div>

                <div className="method-toolbox">
                  <div className="method-toolbox__lid">
                    <Wrench size={16} />
                    <strong>Caixa de ferramentas</strong>
                  </div>
                  <div className="method-toolbox__grid">
                    <article>
                      <span className="method-toolbox__icon method-toolbox__icon--delivery"><ShoppingBag size={18} /></span>
                      <div>
                        <strong>Delivery</strong>
                        <small>App e cardápio próprio</small>
                      </div>
                    </article>
                    <article>
                      <span className="method-toolbox__icon method-toolbox__icon--video"><Clapperboard size={18} /></span>
                      <div>
                        <strong>Vídeo</strong>
                        <small>Edição para redes</small>
                      </div>
                    </article>
                    <article>
                      <span className="method-toolbox__icon method-toolbox__icon--image"><ImagePlus size={18} /></span>
                      <div>
                        <strong>Imagem</strong>
                        <small>Criação e aprimoramento</small>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            </div>

            <div className="method-points">
              {[
                {
                  icon: Users,
                  title: 'Comunidade acessível',
                  text: 'Assinatura mensal com aulas gravadas, sacadas práticas e conteúdo exclusivo no WhatsApp.',
                },
                {
                  icon: Video,
                  title: 'Mentoria ao vivo',
                  text: 'Calls de hotseat para tira-dúvidas, troca de experiências e estratégias no seu negócio.',
                },
                {
                  icon: MessageCircle,
                  title: 'Aprendizado com a turma',
                  text: 'Veja o que outros empreendedores estão aplicando e acelere com exemplos reais.',
                },
                {
                  icon: Calculator,
                  title: 'Materiais práticos',
                  text: 'Apostilas, PDFs, planilhas e guias para executar sem ficar só na teoria.',
                },
                {
                  icon: Target,
                  title: 'Método validado na prática',
                  text: 'Estratégias adaptadas de grandes operações para a realidade do negócio alimentício local.',
                },
                {
                  icon: Sparkles,
                  title: 'Ferramentas e suporte',
                  text: 'Descontos em IA, bônus de ferramentas na mentoria e apoio da equipe para colocar em prática.',
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <article key={item.title}>
                    <span><Icon size={20} /></span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="method-cta">
              <p className="method-highlight">
                Vamos achar o que torna o seu negócio único e mostrar que
                <strong> não existe concorrência</strong> quando você se posiciona
                da maneira certa, começando pelo caminho que cabe no seu momento.
              </p>
              <CtaLink>Ver comunidade e mentoria</CtaLink>
            </div>
          </div>
        </section>

        <section className="benefits-section section-pad" id="beneficios">
          <div className="container">
            <SectionHeading
              eyebrow="Resultados que importam"
              title="O que muda no seu negócio quando você entra na BrioFood"
              description="Na comunidade ou na mentoria, você para de tentar “fazer de tudo” e passa a executar o que gera desejo, venda e lucro."
              center
            />
            <div className="benefits-grid">
              {benefits.map((benefit, index) => {
                const Icon = icons[benefit.icon]
                const tones = ['mint', 'coral', 'lime', 'sand', 'forest', 'lilac'] as const
                const tone = tones[index % tones.length]
                return (
                  <article
                    className={`benefit-card benefit-card--${tone} reveal`}
                    key={benefit.title}
                    style={{ ['--benefit-delay' as string]: `${index * 70}ms` }}
                  >
                    <span className="benefit-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
      </section>

        <section className="offer-section section-pad" id="mentoria">
          <div className="container">
            <SectionHeading
              eyebrow="O que você pode levar"
              title="Ferramentas e conteúdo para colocar seu negócio à frente."
              description="Na comunidade, você acessa o conteúdo e as melhores sacadas. Na mentoria ao vivo, soma hotseat personalizado, materiais avançados e bônus de ferramentas para executar com mais força."
              center
            />
            <div className="deliverables-stack">
              {deliverables.map((item, index) => {
                const Icon = icons[item.icon]
                const isAlt = (index - 1) % 2 === 1
                const isFeature = Boolean(item.featured && item.images?.length)
                const isFeatures = item.variant === 'features' && Boolean(item.featureItems?.length)

                if (isFeatures) {
                  return (
                    <article className="deliverable-card deliverable-card--features reveal" key={item.number}>
                      <div className="deliverable-features-top">
                        <div className="deliverable-copy">
                          <span className="epica-kicker">{item.kicker ?? 'Conteúdo exclusivo'}</span>
                          <h3>
                            {item.title}
                            {item.titleAccent ? (
                              <>
                                {' '}
                                <em>{item.titleAccent}</em>
                              </>
                            ) : null}
                          </h3>
                          <p>{item.description}</p>
                        </div>
                        <div className="deliverable-features-visual deliverable-media--carousel">
                          {item.images?.length ? (
                            <DeliverableImageCarousel images={item.images} />
                          ) : item.image ? (
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              loading="lazy"
                            />
                          ) : null}
                        </div>
                      </div>
                      <BaseEpicaFeatures items={item.featureItems!} />
                    </article>
                  )
                }

                if (isFeature) {
                  return (
                    <div className="deliverable-feature-block" key={item.number}>
                      <article className="deliverable-card deliverable-card--feature reveal">
                        <div className="deliverable-copy">
                          <div className="card-topline">
                            <span className="card-icon"><Icon size={22} /></span>
                          </div>
                          <h3>
                            {item.title}
                            {item.titleAccent ? (
                              <>
                                {' '}
                                <em>{item.titleAccent}</em>
                              </>
                            ) : null}
                          </h3>
                          <p>{item.description}</p>
                          <ul>
                            {item.items.map((detail) => (
                              <li key={detail}><Check size={14} strokeWidth={3} />{detail}</li>
                            ))}
                          </ul>
                          {item.partner ? (
                            <aside className="partner-strip">
                              <img src={item.partner.logo} alt={item.partner.logoAlt} />
                              <div>
                                <strong>{item.partner.headline}</strong>
                                <p>{item.partner.text}</p>
                              </div>
                            </aside>
                          ) : null}
                        </div>
                        <div className="deliverable-media deliverable-media--carousel">
                          <DeliverableImageCarousel images={item.images!} />
                        </div>
                      </article>

                      <div className="menu-steps reveal">
                        <div className="menu-steps__heading">
                          <h4>
                            Comece a receber pedidos em{' '}
                            <em>3 passos simples</em>
                          </h4>
                          <p>Configure uma vez, receba pedidos para sempre. Sem complicação, sem burocracia.</p>
                        </div>

                        <div className="menu-steps__flow">
                          {menuDeliverySteps.map((step, stepIndex) => (
                            <div className="menu-step-wrap" key={step.number}>
                              <article className={`menu-step menu-step--${step.tone}`}>
                                <span className="menu-step__number">{step.number}</span>
                                <div className="menu-step__preview" aria-hidden="true">
                                  {step.tone === 'menu' ? (
                                    <div className="menu-preview">
                                      <div className="menu-preview__search">Buscar no cardápio...</div>
                                      <div className="menu-preview__tags">
                                        <span className="is-active">Destaques</span>
                                        <span>Combos</span>
                                        <span>Pizzas</span>
                                      </div>
                                      <div className="menu-preview__item">
                                        <span />
                                        <div>
                                          <strong>Combo Burger</strong>
                                          <small>R$ 34,90</small>
                                        </div>
                                        <button type="button">+</button>
                                      </div>
                                    </div>
                                  ) : null}
                                  {step.tone === 'share' ? (
                                    <div className="share-preview">
                                      <p>seucardapio.com/seu-negocio</p>
                                      <div className="share-preview__qr"><QrCode size={54} strokeWidth={1.5} /></div>
                                      <span className="share-preview__btn"><Share2 size={16} /><Link2 size={16} /></span>
                                    </div>
                                  ) : null}
                                  {step.tone === 'orders' ? (
                                    <div className="orders-preview">
                                      {[
                                        ['Lucas O.', 'Novo', 'R$ 55,70'],
                                        ['Mariana S.', 'Em preparo', 'R$ 42,00'],
                                        ['Pedro H.', 'Pronto', 'R$ 31,90'],
                                      ].map(([name, status, price]) => (
                                        <div key={name}>
                                          <strong>{name}</strong>
                                          <span data-status={status}>{status}</span>
                                          <small>{price}</small>
                                        </div>
                                      ))}
                                    </div>
                                  ) : null}
                                </div>
                                <h5>{step.title}</h5>
                                <p>{step.description}</p>
                              </article>
                              {stepIndex < menuDeliverySteps.length - 1 ? (
                                <span className="menu-step__arrow" aria-hidden="true"><ArrowRight size={18} /></span>
                              ) : null}
                            </div>
                          ))}

                          <aside className="menu-steps__phone" aria-label="Exemplo de pedido no WhatsApp">
                            <div className="wa-phone">
                              <div className="wa-phone__notch" />
                              <div className="wa-phone__screen">
                                <div className="wa-phone__header">
                                  <strong>Seu Negócio</strong>
                                  <small>online</small>
                                </div>
                                <div className="wa-phone__chat">
                                  <div className="wa-bubble">
                                    <p><strong>Novo pedido</strong></p>
                                    <p>1x Combo Burger</p>
                                    <p>1x Batata Frita</p>
                                    <p>1x Coca 350ml</p>
                                    <p><strong>Total R$ 55,70</strong></p>
                                  </div>
                                  <div className="wa-bubble wa-bubble--ok">
                                    <CheckCircle2 size={14} /> Pedido recebido com sucesso!
                                  </div>
                                </div>
                              </div>
                            </div>
                          </aside>
                        </div>
                      </div>
                    </div>
                  )
                }

                return (
                  <article
                    className={`deliverable-card deliverable-card--compact reveal ${isAlt ? 'deliverable-card--alt' : ''} ${item.badge ? 'deliverable-card--bonus' : ''}`}
                    key={item.number}
                  >
                    <div className="deliverable-copy">
                      <div className="card-topline">
                        <span className="card-icon"><Icon size={22} /></span>
                        {item.badge ? (
                          <span className="card-badge">{item.badge}</span>
                        ) : null}
                      </div>
                      <h3>
                        {item.title}
                        {item.titleAccent ? (
                          <>
                            {' '}
                            <em>{item.titleAccent}</em>
                          </>
                        ) : null}
                      </h3>
                      <p>{item.description}</p>
                      <ul>
                        {item.items.map((detail) => (
                          <li key={detail}><Check size={14} strokeWidth={3} />{detail}</li>
                        ))}
          </ul>
        </div>
                    <div className="deliverable-media">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="audience-section section-pad">
          <div className="container">
            <SectionHeading
              eyebrow="Para quem é"
              title="Feita para quem quer ser mais do que “só mais uma opção”."
              description="Se você tem um negócio alimentício e quer evoluir com método, dá para começar pela comunidade ou ir direto para a mentoria ao vivo."
              center
            />
            <div className="audience-grid">
              <article className="audience-card audience-card--yes reveal">
                <div className="audience-card__media">
                  <img
                    src="/images/audience/audience-sim-marca.jpg"
                    alt="Empreendedora construindo marca forte no negócio alimentício"
                    loading="lazy"
                  />
                </div>
                <div className="audience-card__body">
                  <div className="audience-title">
                    <span><CheckCircle2 /></span>
                    <div>
                      <small>É para você se</small>
                      <h3>Quer vender mais e construir marca</h3>
                    </div>
                  </div>
                  <ul>
                    {[
                      'Quer aprender com experiências reais de outros negócios',
                      'Prefere começar acessível com aulas gravadas',
                      'Ou quer hotseat ao vivo e estratégia personalizada',
                      'Quer conteúdo com intenção de venda',
                      'Está disposto a aplicar o que aprender',
                    ].map((item) => <li key={item}><Check size={16} />{item}</li>)}
                  </ul>
                  <div className="business-tags">
                    {idealBusinesses.slice(0, 8).map((business) => <span key={business}>{business}</span>)}
                  </div>
                </div>
              </article>
              <article className="audience-card audience-card--no reveal">
                <div className="audience-card__media">
                  <img
                    src="/images/audience/audience-nao-passivo.jpg"
                    alt="Negócio parado sem ação, esperando resultado sem executar"
                    loading="lazy"
                  />
                </div>
                <div className="audience-card__body">
                  <div className="audience-title">
                    <span><CircleX /></span>
                    <div>
                      <small>Não é para quem</small>
                      <h3>Quer resultado sem ação</h3>
                    </div>
                  </div>
                  <ul>
                    {[
                      'Não quer aplicar nada no negócio',
                      'Acha que postar qualquer coisa já basta',
                      'Quer só ferramenta, sem estratégia',
                      'Espera milagre sem acompanhar o conteúdo',
                    ].map((item) => <li key={item}><X size={15} />{item}</li>)}
                  </ul>
                  <p>A BrioFood entrega o caminho. Quem executa transforma direção em resultado.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="pricing-section section-pad" id="planos">
          <div className="pricing-section__ribbons" aria-hidden="true">
            <span>BRIOFOOD · COMUNIDADE · MENTORIA · MARCA · BRIOFOOD · COMUNIDADE</span>
            <span>PRODUTO · CONTEÚDO · LUCRO · MARCA · PRODUTO · CONTEÚDO</span>
          </div>
          <div className="container">
            <SectionHeading
              eyebrow="Investimento"
              title="Comece acessível ou vá de mentoria ao vivo."
              description="Dois caminhos, o mesmo método. Escolha o formato que cabe no seu momento e no seu bolso."
              center
            />

            <div className="pricing-plans">
              <article className="plan-card plan-card--community reveal">
                <div className="plan-card__top">
                  <span className="plan-card__eyebrow">Entrada acessível</span>
                  <h3>Comunidade BrioFood</h3>
                  <p>
                    Para quem quer aprender com aulas gravadas, conteúdo exclusivo e as melhores
                    sacadas da consultoria, sem ticket alto para começar.
                  </p>
                </div>

                <div className="plan-card__price">
                  <span className="plan-card__from">Assinatura mensal</span>
                  <p>
                    <span className="plan-card__currency">R$</span>
                    <strong>35</strong>
                    <span className="plan-card__cents">,00</span>
                    <span className="plan-card__period">/mês</span>
                  </p>
                </div>

                <ul className="plan-card__list">
                  {[
                    'Comunidade no WhatsApp com conteúdo exclusivo',
                    'Aulas gravadas e dicas práticas da mentoria',
                    'Aprenda com experiências de outros empreendedores',
                    'Apostilas, PDFs e vídeos exclusivos',
                    '50% de desconto na ferramenta OrdemFlux',
                    'Aula completa de IA para negócios',
                    'Tire dúvidas com o suporte pelos grupos de contato',
                  ].map((item) => (
                    <li key={item}>
                      <span><Check size={14} strokeWidth={3} /></span>
                      {item}
                    </li>
                  ))}
                </ul>

                <CtaLink variant="secondary" className="plan-card__cta" href={siteConfig.communityCheckoutUrl}>
                  Quero entrar na comunidade
                </CtaLink>
              </article>

              <article className="plan-card plan-card--mentoria reveal">
                <div className="plan-card__badge">Apenas 12 vagas</div>
                <div className="plan-card__top">
                  <span className="plan-card__eyebrow">Aceleração ao vivo</span>
                  <h3>Mentoria ao vivo</h3>
                  <p>
                    Programa de 3 meses com lives semanais ou quinzenais, conforme a
                    disponibilidade da turma. Hotseat, tira-dúvidas e estratégias traçadas
                    para o seu negócio. Depois, você segue na comunidade.
                  </p>
                </div>

                <div className="plan-card__price">
                  <span className="plan-card__from">Em até 12x de</span>
                  <p>
                    <span className="plan-card__currency">R$</span>
                    <strong>103</strong>
                    <span className="plan-card__cents">,11</span>
                  </p>
                  <small>ou R$ 997,00 à vista</small>
                </div>

                <ul className="plan-card__list">
                  {[
                    'Programa de 3 meses com lives semanais ou quinzenais',
                    'Calls de hotseat com a turma',
                    'Tira-dúvidas e estratégias personalizadas no seu negócio',
                    'Planilhas, apostilas e materiais práticos',
                    '3 meses grátis na ferramenta OrdemFlux',
                    '1 ano de acesso à Comunidade BrioFood',
                    'Todos os benefícios da Comunidade BrioFood inclusos',
                  ].map((item) => (
                    <li key={item}>
                      <span><Check size={14} strokeWidth={3} /></span>
                      {item}
                    </li>
                  ))}
                </ul>

                <CtaLink className="plan-card__cta plan-card__cta--primary" href={siteConfig.mentorshipCheckoutUrl}>
                  Quero a mentoria ao vivo
                </CtaLink>

                <p className="plan-card__note">
                  <Lock size={14} strokeWidth={2.4} />
                  Apenas 12 vagas para manter qualidade no hotseat
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="mentor-section section-pad" id="celeste">
          <div className="container mentor-grid">
            <div className="mentor-visual reveal">
              <div className="mentor-image">
                <img src="/images/celeste-mentor.png" alt="Celeste Lacerda com croissant da Tazzina" />
              </div>
            </div>
            <div className="mentor-content reveal">
              <span className="eyebrow">Quem vai te guiar</span>
              <h2>Aprenda com quem construiu marca local na prática.</h2>
              <div className="mentor-name">
                <div>
                  <strong>Celeste Lacerda</strong>
                  <span>Fundadora da Tazzina e da Agência Brio 360</span>
                </div>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Celeste Lacerda"
                >
                  <BriefcaseBusiness size={19} />
                </a>
              </div>
              <p>
                Na comunidade e na mentoria, Celeste compartilha o que funciona de verdade:
                produto, pesquisa, conteúdo, lançamentos, influência local e crescimento.
              </p>
              <p>
                Não é teoria de quem nunca abriu um caixa. É método de quem entende
                o desafio diário de vender, se destacar e construir uma marca desejada.
                Agora com um caminho acessível e outro mais personalizado.
              </p>
              <blockquote>
                “Você pode começar gravado na comunidade ou aprofundar ao vivo na mentoria.
                Nos dois casos, aprende com quem vive o desafio real de transformar produto em marca.”
              </blockquote>
            </div>
          </div>
        </section>

        <section className="journey-section section-pad" id="jornada">
          <div className="container">
            <SectionHeading
              eyebrow="Jornada da mentoria ao vivo"
              title="Seis encontros, seis ações concretas para o seu negócio."
              description="Esse é o caminho da mentoria: hotseat ao vivo para diagnosticar, criar, publicar, medir e crescer. Na comunidade, você acessa o conteúdo gravado no seu ritmo."
              light
              center
            />
            <div className="journey-list">
              {calls.map((call) => (
                <article className="journey-card reveal" key={call.number}>
                  <div className="journey-number">
                    <span>Call</span>
                    <strong>{call.number}</strong>
                  </div>
                  <div className="journey-main">
                    <h3>{call.title}</h3>
                    <p>{call.description}</p>
                    <div className="journey-topics">
                      {call.topics.map((topic) => <span key={topic}>{topic}</span>)}
                    </div>
                  </div>
                  <div className="journey-task">
                    <span><CheckCircle2 size={16} /> Tarefa prática</span>
                    <p>{call.task}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="support-strip reveal">
              <div>
                <Users size={22} />
                <p><strong>Comunidade BrioFood</strong>Aulas gravadas, conteúdo exclusivo e troca com outros empreendedores a partir de R$ 35/mês.</p>
              </div>
              <div>
                <MessageCircle size={22} />
                <p><strong>Mentoria ao vivo</strong>Hotseat, tira-dúvidas e estratégias personalizadas no seu negócio, com suporte da equipe.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-cta reveal">
            <div className="footer-cta__copy">
              <span className="eyebrow">BrioFood</span>
              <h2>
                Pronto para tirar seu negócio do improviso?
              </h2>
              <p>
                Comece pela comunidade a partir de R$&nbsp;35/mês ou avance na mentoria
                ao vivo. Método prático para vender mais e construir uma marca desejada.
              </p>
            </div>
            <div className="footer-cta__action">
              <CtaLink>Ver planos e entrar</CtaLink>
              {siteConfig.supportEmail ? (
                <a className="footer-cta__mail" href={`mailto:${siteConfig.supportEmail}`}>
                  {siteConfig.supportEmail}
                </a>
              ) : null}
            </div>
          </div>

          <div className="footer-main">
            <div className="footer-brand">
              <img src="/briofood-logo.svg" alt="BrioFood" />
              <p>
                Comunidade e mentoria para donos de restaurantes, cafeterias
                e negócios locais alimentícios.
              </p>
            </div>
            <div className="footer-links">
              <strong>Navegação</strong>
              <a href="#planos">Comunidade e mentoria</a>
              <a href="#mentoria">O que você leva</a>
              <a href="#jornada">Jornada ao vivo</a>
              <a href="#celeste">Sobre a Celeste</a>
            </div>
            <div className="footer-links">
              <strong>Contato</strong>
              {siteConfig.supportEmail ? (
                <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
              ) : null}
              <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={siteConfig.instagramUrl}>Instagram</a>
            </div>
            <div className="footer-social">
              <strong>Redes</strong>
              <div>
                <a href={siteConfig.instagramUrl} aria-label="Instagram da BrioFood"><Camera size={19} /></a>
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn da BrioFood"><BriefcaseBusiness size={19} /></a>
              </div>
            </div>
          </div>
          <div className="footer-partners">
            <p>Uma parceria entre</p>
            <div className="footer-partners__logos">
              <span className="footer-partners__tazzina">Tazzina</span>
              <span className="footer-partners__and" aria-hidden="true">&</span>
              <a
                className="footer-partners__gobime"
                href="https://gobime.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Gobime
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} BrioFood. Todos os direitos reservados.</span>
            <span>Produto · Conteúdo · Lucro · Marca</span>
          </div>
        </div>
      </footer>

      <a className="mobile-sticky-cta" href={siteConfig.checkoutUrl}>
        Ver planos e entrar <ArrowRight size={17} />
      </a>
    </div>
  )
}

export default App
