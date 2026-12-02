import type {ReactNode} from 'react';
export type IconName = 'arrow-left'|'arrow-right'|'external'|'chevron-down'|'chevron-right'|'check'|'close'|'search'|'calendar'|'clock'|'map-pin'|'copy'|'edit'|'info'|'home'|'expand'|'reset';
const paths: Record<IconName,ReactNode> = {
  'arrow-left':<path d="m12 19-7-7 7-7M5 12h14"/>,
  'arrow-right':<path d="m12 5 7 7-7 7M5 12h14"/>,
  external:<><path d="M13 5h6v6m0-6-9 9"/><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></>,
  'chevron-down':<path d="m6 9 6 6 6-6"/>,
  'chevron-right':<path d="m9 6 6 6-6 6"/>,
  check:<path d="m5 12 4 4L19 6"/>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
  search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  'map-pin':<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  copy:<><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
  edit:<><path d="m15 5 4 4M5 19l1-5L16 4a2.8 2.8 0 0 1 4 4L10 18l-5 1Z"/></>,
  info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
  home:<><path d="m3 10 9-7 9 7M5 9v11h14V9M10 20v-6h4v6"/></>,
  expand:<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
  reset:<><path d="M3 12a9 9 0 1 1 3 6.7M3 5v7h7"/></>,
};
export function Icon({name,className=''}:{name:IconName;className?:string}){return <svg className={`ui-icon ${className}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>}
