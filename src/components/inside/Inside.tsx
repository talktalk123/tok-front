import ClinicLocation from '@/components/ClinicLocation';
import { belowFold } from './defer';
import extra from '@/components/motion/extra.json';
import { withQuestions } from '@/components/motion/questions';
import { Cases, Manual, Intake, Accident, Author, Reel } from '@/components/motion/MediaSections';
import { Packs, TreatmentReads } from '@/components/motion/Journal';
import { clinicBlock } from '@/lib/clinicChannels';
import { Records, FieldNote, Pharmacy, FocusStory } from '@/components/motion/Stories';
import MotionLayer from '@/components/motion/MotionLayer';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';
import { RenderBlock } from '@/components/cms/BlockRenderer';
import { fieldToHtml } from '@/lib/cms/blocks';
import type { CmsPage, HeroData, TableData, TwoColumnData, InfoColumnsData, RawHtmlData } from '@/lib/cms/blocks';
import plans from './routes.json';
import './inside.css';

// No alternative content store: the routing guide contains only labels and targets.
type Route = keyof typeof plans;
const anchor = (index:number) => 'visit-section-' + index;
export function supportsPage(page:CmsPage, path:string):page is CmsPage & {slug:Route} {
  if (!Object.hasOwn(plans,page.slug) || path!=='/'+page.slug) return false;
  const guide = plans[page.slug as Route];
  const blocks=page.blocks;
  if (blocks.some(x=>!x.data||x.visible===false) || blocks.map(b=>b.type).join(' ')!==guide.layout) return false;
  const hero=blocks[0].data as HeroData;
  if (hero.theme!=='light' || !hero.title || hero.bgImage || !Array.isArray(hero.buttons) ||
      (guide.image ? (hero.bg?.type!=='image'||hero.bg.value!==guide.image) : (hero.bg?.type!=='color'||hero.bg.value))) return false;
  if (page.slug==='about' && ![1,3].every(i=>(blocks[i].data as TwoColumnData).image?.src)) return false;
  return guide.jumps.every(({at,check})=>{
    const b=blocks[at];
    if (b.type==='raw-html') return (b.data as RawHtmlData).html?.includes(check);
    if (b.type==='info-columns') {
      const p=(b.data as InfoColumnsData).left;
      return (p?.heading || p?.title)===check;
    }
    return 'heading' in b.data && b.data.heading===check;
  });
}

function Comparison({ data }: {data: TableData}) {
  return <section className="in-table in-width">
    {data.eyebrow && <p className="in-caption">{data.eyebrow}</p>}
    {data.heading && <h2>{data.heading}</h2>}
    {data.intro && <p>{data.intro}</p>}
    <table aria-label={data.heading} role="table">
      <thead role="rowgroup"><tr role="row">{data.headers.map((h,i)=><th key={i} scope="col" role="columnheader">{h}</th>)}</tr></thead>
      <tbody role="rowgroup">{data.rows.map((row,i)=><tr key={i} role="row">{row.map((text,j)=>j===0 ?
        <th key={j} role="rowheader" scope="row">{text}</th> :
        <td key={j} role="cell" data-label={data.headers[j]}>{text}</td>)}</tr>)}</tbody>
    </table>
  </section>;
}

function Titles({ page }: {page:CmsPage & {slug:Route}}) {
  const guide=plans[page.slug];
  const hero=page.blocks[0].data as HeroData;
  const edits=page.slug==='beauty'||page.slug==='chuna'||page.slug==='car-accident'?page.slug:null;
  const previous:Record<string,string[]>={
  "car-accident": [
    "교통사고 후 통증,<br /><span class=\"text-primary\">초기 상태 확인이 중요합니다.</span>",
    "사고 직후뿐 아니라 이후 달라진 불편함도 진료 때 말씀해 주세요."
  ],
  "beauty": [
    "잡티·붉은기·피부결 고민,",
    "피부 상태와 회복 일정을 살펴 레이저와 스킨부스터 등 선택지를 설명합니다."
  ],
  "chuna": [
    "통증 부위와 반복되는 원인을<br /><span class=\"text-primary\">함께 살펴봅니다.</span>",
    "고개를 돌릴 때, 오래 앉았다 일어설 때 어디가 불편한지부터 함께 살핍니다."
  ]
};
  const intro=edits && previous[edits][0]===hero.title && previous[edits][1]===(hero.subtitle2||hero.subtitle) ? extra.head[edits] : null;

  const about=page.slug==='about';
  // Decorative art direction only for the supported CMS layout. Section text remains server-rendered.
  const detail = ({chuna:'neck'} as Record<string,string>)[page.slug];
  const note = page.slug==='medicine' ? (page.blocks[4].data as RawHtmlData).html : '';
  const samples = Array.from((note || '').matchAll(/<h4[^>]*>\s*#?([1-6])\s*([^<>]+?)\s*<\/h4>/g));
  const letter = samples.length===6 && note?.includes('한약 설명서') && note?.includes('구성 예시');
  const directions=page.slug==='how-to-come';
  return <>
    <header className="in-top">
      <div className="in-width in-intro">
        <div className="in-titles">
          <div className="in-mark"><span>{hero.breadcrumb}</span><span lang="en">{hero.eyebrow || hero.badge}</span></div>
          {intro?<h1>{intro[0]}<br/><span className="text-primary">{intro[1]}</span></h1>:<h1 dangerouslySetInnerHTML={{__html:fieldToHtml(hero.title,hero.titleAccent)}} />}
        </div>
        {page.slug==='beauty' ? <Reel/> : guide.image && (page.slug==='medicine' ? <Records/> : <figure className="in-visual"><div><img src={detail ? '/clinic-film/'+detail+'.webp' : hero.bg.value==='/images/accident-hero-hd.webp?v=2'?'/clinic-film/accident-hero-hd.webp':hero.bg.value} alt="" width={detail ? 1440 : 1500} height={detail ? 810 : 1000} fetchPriority="high" /></div><figcaption>{guide.caption}</figcaption></figure>)}
        {about && <div className="in-directors">{[1,3].map(index=>{
          const current=page.blocks[index].data as TwoColumnData;
          return <a key={index} href={'#'+anchor(index)}><img alt={current.image.alt} src={current.image.src} width={560} height={700} fetchPriority="high"/><span>{current.heading}</span></a>;
        })}</div>}
        <div className="in-contact">
          {intro?<p>{intro[2]}</p>:(hero.subtitle2 || hero.subtitle) && <p dangerouslySetInnerHTML={{__html:fieldToHtml(hero.subtitle2 || hero.subtitle)}}/>}
          {about && hero.tags && <ul className="in-principles">{hero.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>}
          {hero.buttons.length>0 && <div className="in-actions">{hero.buttons.map((b,i)=><a key={i} href={b.href} {...(b.href.startsWith('https://')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{b.label}</a>)}</div>}

          {page.slug==='chuna'&&<div className="jr-add jr-paths"><a href="#hammer">추나 효과와 비용</a><a href="#pain-reads">목·허리 진료와 처방 사례</a></div>}
          {page.slug==='medicine'&&<div className="jr-add jr-paths"><a href="#prescriptions">처방 사례 4편</a><a href="#prescription">한약 설명서</a><a href="#herb-packs">포장 영상</a></div>}
          {page.slug==='beauty'&&<div className="jr-add jr-paths"><a href="#skin-guide">잡티 진료 기준</a><a href="#book-story">스킨부스터 책과 구매처</a><a href="#skin-reads">진료 질문과 사례</a></div>}
          {page.slug==='car-accident'&&<div className="jr-add jr-paths"><a href="#first-check">오실 때마다 확인하는 변화</a></div>}
          {page.slug==='how-to-come'&&<a className="tx-intent" href="#find-us">사진으로 입구 찾기<span aria-hidden="true">↓</span></a>}
        </div>
      </div>
    </header>
    <nav className="in-guide" aria-label="이 페이지에서 바로 찾기" id="inside-guide" tabIndex={-1}><div className="in-width">{guide.jumps.map(j=><a key={j.at} href={'#'+anchor(j.at)}>{page.slug==='car-accident'&&j.at===1?'편타성 손상 영상':j.label}</a>)}</div></nav>
    {page.slug==='medicine'&&<Cases/>}
    {letter&&<section className="tx-feature tx-paper" id="prescription" aria-labelledby="rx-explain"><div className="in-width tx-split"><div className="tx-copy"><p className="tx-kicker">한약과 함께 드리는 설명서</p><h2 id="rx-explain">왜 이 한약을 처방했는지,<br/>집에서도 다시 보실 수 있게.</h2><p>진료실에서 들은 내용을 모두 기억하기는 어렵습니다. 어떤 증상을 살폈고 어떤 방향으로 처방했는지, 어떻게 복용하면 좋을지 한 분씩 설명서에 적어 드립니다.</p><a className="tx-read" href="#visit-section-4">설명서 본문 예시 읽기 <span aria-hidden="true">↓</span></a></div><figure className="in-visual tm-letter">
          <a href={'#'+anchor(4)} aria-label="한약 설명서 구성 예시로 이동">
            <img src="/clinic-film/writing.webp" width={1400} height={1000} alt="" loading="lazy" />
            <span className="tm-leaf" aria-hidden="true">
              <small>톡바른경희한의원 본점</small>
              <strong>한약 설명서</strong>
              {samples.map((s)=><span className="tm-item" key={s[1]}><span>{'0'+s[1]}</span>{s[2]}</span>)}
            </span>
          </a>
          <figcaption>한약 설명서 구성 예시 보기 <span aria-hidden="true">↘</span></figcaption>
        </figure></div></section>}
    {page.slug==='chuna'?<Manual/>:page.slug==='car-accident'?<Intake/>:!directions && <FocusStory page={page.slug}/>}
    {page.slug==='beauty'&&<Author/>}
    {!about && !directions && <div className="in-width in-context">
      {hero.subtitle2 && hero.subtitle && <p dangerouslySetInnerHTML={{__html:fieldToHtml(hero.subtitle)}}/>}
      {hero.tags && <ul>{hero.tags.map((tag,i)=><li key={i}>{tag}</li>)}</ul>}
    </div>}
  </>;
}

export default function Inside({page}:{page:CmsPage & {slug:Route}}) {
  return <>
    <a href="#inside-guide" className="in-skip">페이지 목차로 바로가기</a>
    <Navbar activePage={'/'+page.slug}/>
    <div className={'in-site in-'+page.slug}>
      <MotionLayer />
      <Titles page={page}/>
      {page.blocks.map((b,i)=>{
        if(i===0) return null;
        if(page.slug==='car-accident'&&i===1&&b.type==='text-panel')return <div key={b.id} className="visit-summary"><Accident/><details className="visit-more in-width"><summary>사고 뒤 증상과 진료 안내 더 읽기</summary><RenderBlock block={b}/></details></div>;
        const plain=b.type==='raw-html' && typeof (b.data as RawHtmlData).html==='string' &&
          !(b.data as RawHtmlData).html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<details class="tbr-mobile">[\s\S]*?<\/details>/g,'').replace(/<[^>]*>/g,'').trim();
        return <div className={'in-section in-'+b.type+(plain?' in-style':'')} key={b.id} id={anchor(i)} tabIndex={-1}>
          {page.slug==='about' && i===5 && <figure className="tm-space" aria-hidden="true">
            <img alt="" src="/clinic-film/arrival.webp" width={1536} height={640} loading="lazy" />
          </figure>}
          {b.type==='table'? <Comparison data={b.data as TableData}/> : b.type==='info-columns' && page.slug==='how-to-come' ? <ClinicLocation block={clinicBlock(b)}/> : <RenderBlock block={withQuestions(belowFold(clinicBlock(b)),page.slug)}/>}
          {page.slug==='medicine' && i===4 && <><Packs/><Pharmacy/></>}
          {page.slug==='how-to-come' && i===2 && <FocusStory page={page.slug}/>}
          {page.slug==='about' && i===5 && <FieldNote page={page.slug}/>}
          {i===5 && (page.slug==='chuna'||page.slug==='beauty') && <TreatmentReads page={page.slug}/>}
        </div>;
      })}
    </div>
    <SiteFooter/>
  </>;
}
