import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, isRouteErrorResponse, Link } from 'react-router';
import {Header,Footer} from './components/layout';
import type {ReactNode} from 'react';
import './styles/main.css';
import './styles/refinement.css';
export function Layout({children}:{children:ReactNode}){return <html lang="pt-BR"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="theme-color" content="#F8F5F0"/><link rel="icon" href="/favicon.svg" type="image/svg+xml"/><Meta/><Links/></head><body>{children}<ScrollRestoration/><Scripts/></body></html>}
export default function App(){const booking=useLocation().pathname.replace(/\/$/,'')==='/agendar';return <><a className="skip" href="#conteudo">Ir para o conteúdo</a><Header booking={booking}/><main id="conteudo"><Outlet/></main><Footer/></>}
export function ErrorBoundary({error}:{error:unknown}){return <main className="section container"><h1>{isRouteErrorResponse(error)&&error.status===404?'Esse caminho não foi encontrado.':'Não foi possível abrir esta página.'}</h1><Link className="button" to="/cuidados/">Explorar cuidados</Link></main>}
