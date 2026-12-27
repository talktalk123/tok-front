'use client';
import Link from 'next/link';
import './visits.css';
const care=[['/medicine','한약·보약'],['/chuna','추나·통증'],['/car-accident','교통사고'],['/beauty','피부미용'],['/pillow','맞춤 베개']] as const;
const all=[['/','메인'],['/about','톡바른 소개'],...care,['/how-to-come','진료 안내'],['/faq','FAQ'],['/ai-content','자료실']] as const;
interface NavbarProps{activePage?:string;variant?:'fixed'|'sticky'}
export default function Navbar({activePage,variant='sticky'}:NavbarProps){
 const current=(to:string)=>activePage===to?'page' as const:undefined;
 const tab=([to,title]:readonly [string,string])=><Link prefetch={false} href={to} key={to} aria-current={current(to)}>{to==='/pillow'?'써비카3D 베개':title}</Link>;
 return <nav className={'tbr-shared-nav tx-mast '+(variant==='fixed'?'tx-fixed':'')} aria-label="본점 메뉴">
   <div className="tx-head">
    <Link prefetch={false} href="/" className="tx-home" aria-label="톡바른경희한의원 메인"><strong><span>톡바른</span>경희한의원</strong><small>Talk Bareun Kyunghee</small></Link>
    <div className="tx-full">{all.slice(0,2).map(tab)}<div className="tx-treatments" role="group" aria-label="진료 바로가기">{care.map(tab)}</div>{all.slice(2+care.length).map(tab)}</div>
    <div className="tx-side">
      <Link prefetch={false} href="/about" aria-current={current('/about')}>의료진</Link>
      <Link prefetch={false} href="/how-to-come" aria-current={current('/how-to-come')}>진료안내</Link>
      <Link prefetch={false} className="tx-extra" href="/faq" aria-current={current('/faq')}>FAQ</Link>
      <Link prefetch={false} className="tx-extra" href="/ai-content" aria-current={current('/ai-content')}>자료실</Link>
    </div>
    <a className="tx-book tbr-booking" href="https://booking.naver.com/booking/13/bizes/1171309" target="_blank" rel="noopener noreferrer" aria-label="네이버 빠른 예약하기"><span>네이버 </span>예약</a>
    <details className="tx-more" onKeyDown={e=>{if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false}}>
     <summary aria-label="전체 메뉴" title="전체 메뉴"><span aria-hidden="true"/></summary>
     <div>{all.map(([to,title])=><Link prefetch={false} href={to} key={to} aria-current={current(to)} onClick={e=>e.currentTarget.closest('details')?.removeAttribute('open')}>{title}</Link>)}</div>
    </details>
   </div>
   <div className="tx-rail" role="group" aria-label="진료 바로가기">{care.map(([to,name])=><Link prefetch={false} href={to} key={to} aria-current={current(to)}>{name}</Link>)}</div>
 </nav>;
}
