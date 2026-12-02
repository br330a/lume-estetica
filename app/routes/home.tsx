import {Link} from 'react-router';
import {Icon} from '../components/icon';
import {cares,faqs} from '../data/content.mjs';
import {bookingLink,CareCard,CTA,FAQ,Img} from '../components/ui';
import {pageMeta} from '../components/seo';
export const meta=()=>pageMeta('Estética & bem-estar','Cuidados faciais, corporais e rituais de bem-estar. Conheça a LUME, um projeto demonstrativo de estúdio de estética.','/');
export default function Home(){return <>
  <section className="hero container">
    <div className="hero-copy">
      <p className="eyebrow">Estética facial & corporal</p>
      <h1>Um tempo<br className="desktop-break"/> para <em>você.</em></h1>
      <p>Cuidados para o rosto e o corpo, em um ambiente tranquilo. Escolha o atendimento que combina com a sua rotina.</p>
      <div className="actions"><Link className="button" to="/agendar/">Solicitar agendamento <Icon name="arrow-right"/></Link><Link className="button outline" to="/cuidados/">Conhecer os cuidados</Link></div>
      <p className="hero-note">Atendimentos de 30 a 90 minutos. <span>Valores no catálogo.</span></p>
    </div>
    <figure className="hero-art"><Img name="hero" alt="Sala de atendimento conceitual" eager/><figcaption>Imagem ilustrativa gerada por IA · Estúdio fictício</figcaption></figure>
  </section>
  <section className="category-strip"><div className="container category-links"><span>O que você procura?</span>{[['Face','Cuidados faciais'],['Corpo','Cuidados corporais'],['Rituais','Rituais de bem-estar']].map(([category,label])=><Link key={category} to={`/cuidados/?categoria=${encodeURIComponent(category)}`}>{label}<Icon name="chevron-right"/></Link>)}</div></section>
  <section className="section container home-featured"><div className="section-heading"><div><h2>Cuidados em destaque</h2><p>Conheça os procedimentos, o tempo de atendimento e os valores demonstrativos.</p></div><Link className="button outline" to="/cuidados/">Ver catálogo completo <Icon name="arrow-right"/></Link></div><div className="cards">{['hidratacao-facial','massagem-relaxante','ritual-pausa'].map(id=>{const c=cares.find(x=>x.id===id);return c?<CareCard key={id} care={c}/>:null})}</div></section>
  <section className="experience"><div className="container space-teaser"><figure className="space-photo"><div className="space-photo-pair"><Img name="espaco-1" alt="Sala de atendimento conceitual"/><Img name="espaco-2" alt="Toalhas e produtos de cuidado ilustrativos"/></div><figcaption>Imagens geradas por IA. Não retratam um estabelecimento real.</figcaption></figure><div><span className="eyebrow">O espaço</span><h2>Conforto, privacidade<br/> e atenção aos detalhes.</h2><p>A proposta da LUME é receber cada pessoa com tranquilidade, respeitando suas preferências e reservando o tempo necessário para cada atendimento.</p><Link className="button outline" to="/espaco/">Conhecer o espaço e a equipe <Icon name="arrow-right"/></Link></div></div></section>
  <section className="section container home-process"><div className="section-heading"><div><h2>Como solicitar um horário</h2><p>Você pode conferir os detalhes antes de concluir.</p></div></div><div className="steps-home">{[['01','Escolha um cuidado','Veja os procedimentos e as opções de duração.'],['02','Indique sua preferência','Escolha um dia, horário e, se desejar, a profissional.'],['03','Revise a mensagem','Confira as informações e copie a solicitação. A demonstração não realiza reservas.']].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
  <section className="section container faq-layout"><div><h2>Antes de agendar</h2><p>Informações para escolher com tranquilidade.</p><Link className="text-link" to="/contato/">Todas as perguntas <Icon name="chevron-right"/></Link></div><FAQ items={[faqs[0],faqs[2],faqs[4]]}/></section>
  <CTA/><div className="container demo-note">LUME é um estúdio fictício criado para demonstrar uma experiência digital. <Link to="/privacidade/">Saiba mais sobre a demonstração.</Link> Se ainda não escolheu um cuidado, <Link to={bookingLink('conversa-inicial')}>comece com uma conversa inicial.</Link></div>
</>}
