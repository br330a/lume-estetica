import {Link} from 'react-router';
import {Icon} from '../components/icon';
import {pageMeta} from '../components/seo';
export const meta=()=>pageMeta('Página não encontrada','Esse caminho não foi encontrado.','/404.html',true);
export default function Missing(){return <section className="container notfound"><span className="eyebrow">Página não encontrada · 404</span><h1>Esse caminho não foi encontrado.</h1><p>O endereço pode ter mudado. Você pode voltar ao início ou explorar o catálogo.</p><Link className="button" to="/cuidados/">Explorar cuidados <Icon name="arrow-right"/></Link><Link className="button outline" to="/"><Icon name="home"/> Voltar ao início</Link></section>}
