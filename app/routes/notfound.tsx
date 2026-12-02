import {Link} from 'react-router';
import {pageMeta} from '../components/seo';
export const meta=()=>pageMeta('Página não encontrada','Esse caminho não foi encontrado.','/404.html',true);
export default function Missing(){return <section className="container notfound"><span className="eyebrow">404 / UMA PEQUENA PAUSA</span><h1>Esse caminho não foi encontrado.</h1><p>Vamos voltar aos cuidados?</p><Link className="button" to="/cuidados/">Explorar cuidados ↗</Link><Link className="text-link" to="/">Voltar ao início</Link></section>}
