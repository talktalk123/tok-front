import ClinicLocation from '@/components/ClinicLocation';
import ClinicPhoto from '@/components/ClinicPhoto';
import { Opening, Choices, Desk } from '@/components/motion/MediaSections';
import { clinicBlock, PILLOW_BLOG } from '@/lib/clinicChannels';
import MotionLayer from '@/components/motion/MotionLayer';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';
import CmsPageShell from '@/components/cms/CmsPage';
import { RenderBlock } from '@/components/cms/BlockRenderer';
import { fieldToHtml } from '@/lib/cms/blocks';
import type { CmsPage, HeroData, RawHtmlData, TwoColumnData, CardGridData, CardListData,
  ProcessStepsData, FloatingToolbarData, InfoColumnsData } from '@/lib/cms/blocks';
import Link from 'next/link';
import './front.css';
import '@/components/motion/film.css';

// Render only the known home pattern. Unknown layouts keep the full CMS renderer.
const order = 'floating-toolbar hero raw-html raw-html card-list card-grid raw-html two-column two-column process-steps faq info-columns';
const media = [
  { href: '/beauty', file: 'home-clinic-skin-hd.webp?release=hdcards', caption: '본점 피부미용 장비' },
  { href: '/chuna', file: 'clinic-treatment-2026.webp?v=clinic2', caption: '본점 자기장치료 장비' },
  { href: '/medicine', file: 'clinic-herbal-anonymized.webp?v=clinic2', caption: '본점 한약 조제 기록' },
  { href: '/car-accident', file: 'home-traffic-hd.webp?release=hdcards', caption: '이해를 돕기 위한 연출 이미지' },
];
const pillowPhoto = 'https://voxelvital.com/images/hero_cervica.webp';
const heroSrc = '/images/home-hero-hd-gap.webp?version=2';
const original = (page: CmsPage) => <CmsPageShell page={page} activePage="/" />;
// Do not merge on a keyword or on a substring. These are paired short/long versions
// reviewed on the published page. Future edits which differ remain visible.
const overlap = new Map<string,string>([
  ['전국한의학학술대회 레이저세션 대표강사','2025·2026 전국한의학학술대회 레이저세션 대표강사'],
  ['2026년 K-MEX 보수교육 강의','2026 K-MEX 보수교육 강의: 스킨부스터 선택기준과 유효성분 전달방법'],
  ['대한한의사협회 미용의료 안전성교육 이수','대한한의사협회 미용의료 안전성교육·추나교육 이수'],
  ['대한한의사협회 추나교육 이수','대한한의사협회 미용의료 안전성교육·추나교육 이수'],
]);
function distinctHistory(lead: string[], history: string[]) {
  const seen = new Set<string>();
  return [...lead,...history].filter(text => {
    const key = text.replace(/(\d{4})년/g,'$1').replace(/[\s『』]/g,'');
    if (seen.has(key) || lead.includes(overlap.get(text) ?? '\0')) return false;
    seen.add(key);
    return true;
  });
}
function getQuick(html: string) {
  if (typeof html !== 'string') return;
  // The second menu is hidden in production by the shared Navbar. Keep the visible one.
  const markup = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').trim();
  return markup.match(/^(<div class="tbr-quick">[\s\S]+<\/div>)\s*<details class="tbr-mobile">[\s\S]+<\/details>$/)?.[1];
}
function P({ value }: { value?: string }) {
  return value ? <p dangerouslySetInnerHTML={{ __html: fieldToHtml(value) }} /> : null;
}
export default function ClinicFront({ page }: { page: CmsPage }) {
  const b = page.blocks;
  if (page.slug !== 'home' || b.map(x => x.type).join(' ') !== order || b.some(x=>x.visible === false || !x.data)) return original(page);
  const top = b[1].data as HeroData;
  const tools = (b[0].data as FloatingToolbarData).items;
  const shortcuts = (b[2].data as RawHtmlData).html;
  const quick = getQuick(shortcuts);
  const portrait = (b[3].data as RawHtmlData).html;
  // Map only the two known CMS portrait versions. Newly selected photos keep their original URL.
  const webPortrait = typeof portrait === 'string' ? portrait
    .replaceAll('src="/images/director-lee-clean.webp?v=2"','src="/clinic-film/director-lee-clean.webp"')
    .replaceAll('src="/images/director-jeong-hd.webp?v=2"','src="/clinic-film/director-jeong-hd.webp"') : portrait;
  const experience = b[4].data as CardListData;
  const treatments = b[5].data as CardGridData;
  const people = [b[7].data as TwoColumnData,b[8].data as TwoColumnData];
  const process = b[9].data as ProcessStepsData;
  const info = b[11].data as InfoColumnsData;
  const directions = info.left?.buttons?.find(x => x.href === '/how-to-come');
  const pillow = treatments.cards?.[4];
  const teamReady = experience.cards?.length === 2 && people.every((p,i)=>
    p.heading === experience.cards[i]?.title && !!p.image?.src && typeof portrait === 'string' &&
    portrait.includes(p.image.src) && portrait.includes(p.heading) && p.image.alt === p.heading &&
    p.imageCaption?.title === p.heading && p.imageCaption?.label === 'Director' && p.eyebrow === 'Doctor' &&
    Array.isArray(p.paragraphs) && Array.isArray(p.listCard?.items) && Array.isArray(experience.cards[i]?.items) &&
    p.listCard?.items?.length && experience.cards[i]?.items?.length && !p.buttons?.length && !p.badges?.length && !p.list?.length &&
    !experience.cards[i].subtitle && !experience.cards[i].num);
  if (!top.title || top.bgImage || top.bg?.type !== 'color' || top.bg.value || top.theme !== 'light' || top.badge || top.tags?.length || top.breadcrumb ||
      experience.eyebrow !== 'OUR DOCTORS' || process.eyebrow !== 'Process' || treatments.eyebrow ||
      !top.buttons?.length || top.buttons[0].href !== 'https://booking.naver.com/booking/13/bizes/1171309' ||
      !top.buttons[1]?.href?.startsWith('tel:') || top.buttons.length !== 2 || !tools?.length || !directions || !teamReady || !process.steps?.length ||
      !quick || !shortcuts.includes(heroSrc) || (quick.match(/<a\s/g)||[]).length !== 4 ||
      treatments.cards?.length !== 5 || !media.every((v,i)=>shortcuts.includes(v.file) && v.href === treatments.cards[i]?.href && quick.includes('href="'+v.href+'"')) ||
      pillow?.href !== '/#pillow' || !(b[6].data as RawHtmlData).html?.includes('id="pillow"') ||
      !(b[6].data as RawHtmlData).html.includes(pillowPhoto) || !quick.includes('</div><span class="tbr-sr">')) return original(page);
  // The CMS stores four short paths, plus a fifth product in the full list. Preserve its original home anchor below.
  const choices = [...media, {href: '/pillow', file: pillowPhoto, caption:'복셀바이탈 공식 제품 이미지'}];
  return <>
    <a className="tb-skip" href="#care-start">진료 선택으로 바로가기</a>
    <Navbar activePage="/" />
    <div className="tb-front">
      <MotionLayer />
      <Opening/><Choices/><Desk/>
      <div className="id28-folds">
      <details className="id28-fold" open><summary>두 원장 이력과 활동</summary>
      <div className="tb-width tb-team" id="doctors">
        <div className="tb-portraits"><RenderBlock block={{...b[3],data:{...b[3].data,html:webPortrait.replace(/<img\b(?![^>]*\bloading=)/gi,'<img loading="lazy"').replace(/loading="eager"/g,'loading="lazy"')}}} /></div>
        <section className="tb-people">
          <h2>{experience.heading}</h2><p>{experience.intro}</p>
          {people.map((person,i)=>{
            const summary=experience.cards[i];
            const history=distinctHistory(summary.items,person.listCard?.items || []);
            const link=person.listCard?.link;
            return <article key={person.heading}>
              <h3>{person.heading}</h3>
              <ul>{history.slice(0,2).map((line,j)=><li key={j}>{line}</li>)}</ul>
              <details><summary>{person.heading}의 {person.listCard?.title||'이력'}</summary>
                {person.paragraphs.map((line,j)=><p key={j}>{line}</p>)}
                <ul>{history.slice(2).map((line,j)=><li key={j}>{line}</li>)}</ul>
                {link && <Link href={link.href}>{link.label}</Link>}
              </details>
            </article>;
          })}
        </section>
      </div>
      </details>
      <details className="id28-fold" open><summary>진료별 치료 방법과 장비</summary>
      <section className="tb-care" id="care"><div className="tb-width">
        <h2>{treatments.heading}</h2><p>{treatments.intro}</p>
        <div className="tb-pairs">{choices.map((m,i)=>{
          const card=treatments.cards[i];
          return <Link key={m.href} className="tb-pair" href={m.href==='/pillow'?PILLOW_BLOG:m.href} {...(m.href==='/pillow'?{'data-pillow':'blog',target:'_blank',rel:'noopener noreferrer'}:{})}>
            <span className="tb-carecopy"><strong>{card.title}</strong><span>{m.href==='/car-accident'&&card.desc==='교통사고 후 불편한 부위와 몸 상태를 살피고 자동차보험 진료를 안내합니다.'?'오실 때마다 통증이 어떻게 달라졌는지 확인하고 치료할 부위와 방법을 조정합니다.':card.desc}</span><span>{m.href==='/pillow'?'본점 블로그에서 보기':'자세히 보기'}</span></span>
            <span className="tb-careimg">{m.href==='/beauty' ? <ClinicPhoto file="home-clinic-skin-hd"><img width="1600" height="1200" alt="" src="/clinic-film/home-clinic-skin-hd.webp" loading="lazy" /></ClinicPhoto> : <img width="740" height="560" src={m.href==='/pillow' ? '/clinic-film/hero_cervica.webp' : '/clinic-film/'+m.file.split('?')[0]} alt="" loading="lazy" />}<small>{m.caption}</small></span>
          </Link>;
        })}</div>
      </div></section>
      </details>
      <details className="id28-fold" open><summary>처음 오실 때 진료 순서</summary>
      <div className="tb-message tb-width"><p dangerouslySetInnerHTML={{__html:fieldToHtml(top.title,top.titleAccent)}}/><P value={top.subtitle}/><P value={top.subtitle2}/></div>
      <section id="first-visit" className="tb-width tb-visit"><div><h2>{process.heading}</h2><p>{process.intro}</p>
        <Link href={directions.href}>처음 오시는 길과 주차 안내</Link></div>
        <ol>{process.steps.map((step,i)=><li key={i}><span>{step.num}</span><div><h3>{step.title}</h3><p>{step.desc}</p></div></li>)}</ol>
      </section>
      </details>
      <details className="id28-fold" open><summary>써비카3D 맞춤 베개 안내</summary>
      <div className="tb-product">
        <div className="tb-width tb-product-links"><div><a href={PILLOW_BLOG} target="_blank" rel="noopener noreferrer" title="본점 블로그에서 베개 설명 읽기">{pillow.title}</a><p>{pillow.desc}</p></div><Link href="/pillow">측정·가격·주문 자세히 보기</Link></div>
        <RenderBlock block={clinicBlock(b[6])} />
      </div>
      </details>
      </div>
      <div className="tb-qa"><RenderBlock block={b[10]} /></div>
      <div className="tb-location"><ClinicLocation block={clinicBlock(b[11])} /></div>
      <nav className="tb-contact" aria-label="예약과 문의"><div className="tb-width">{tools.map(t=><a key={t.href} href={t.href} {...(t.href.startsWith('https://')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{t.label}</a>)}</div></nav>
    </div>
    <SiteFooter />
  </>;
}
