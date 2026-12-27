import { Film, FollowUp } from './Journal';
import type { ReactNode } from 'react';
const months = [
  { month: 11, post: '224504251805' },
  { month: 10, post: '224462475505' },
  { month: 9, post: '224442865351' },
  { month: 8, post: '224405712090' },
  { month: 7, post: '224382376465' },
  { month: 6, post: '224340632667' },
];
function Post({id,children,label}:{id:string;children:ReactNode;label?:string}) {
 return <a className="tm-original" href={'https://blog.naver.com/talktalkhani/'+id} target="_blank" rel="noopener noreferrer" aria-label={label?label+' (새 탭)':undefined} title="블로그 글 새 탭에서 열기">{children}{!label&&<span className="tm-out" aria-hidden="true">↗</span>}</a>;
}
export function Records(){return <section className="tm-album" id="monthly" aria-labelledby="tm-month-heading" aria-roledescription="월별 조제 영상과 사진첩">
 <div className="tx-record-head"><h2 id="tm-month-heading">본점 한약 조제 기록 <span>2026년 6월~11월</span></h2>
 <button type="button" className="tx-auto" hidden data-paused="true" aria-label="조제 영상 재생">영상 재생</button></div>
 <div className="tm-pages"><div className="tm-reel" role="group" tabIndex={0} aria-label="월별 조제 사진. 좌우로 넘겨 보세요.">
 {months.map(({month,post},k)=><figure key={month} id={'monthly-'+month}>
  <Post id={post} label={month+'월 조제 사진과 결산 글을 본점 블로그에서 읽기'}>
    <span className="tm-board"><img draggable={false} alt={'2026년 '+month+'월 본점에서 조제한 한약 사진 모음'} width={724} height={464} loading={k<2?'eager':'lazy'} fetchPriority={k===0?'high':'auto'} src={'/clinic-film/m'+month+'.webp'}/></span>
    <span className="tx-desc"><strong>{month}월 조제 기록 <small className="jr-month-time" aria-hidden="true">18초</small></strong><span className="tx-caption">{month}월 블로그 글 읽기 <span aria-hidden="true">↗</span></span></span>
  </Post>
 </figure>)}
 </div><div className="jr-month-film" aria-hidden="true"><video playsInline muted loop preload="none" width="864" height="560" data-film-src="/clinic-film/log-months.mp4" data-film-poster="/clinic-film/log-months.webp" tabIndex={-1}/><span className="jr-line"><i/></span></div></div>
 <div className="tm-month-nav">
  <button className="tx-prev" type="button" aria-label="앞 사진" hidden>←</button>
  <div className="tm-months" role="group" aria-label="조제한 달 선택">{months.map(({month},k)=><a key={month} href={'#monthly-'+month} aria-current={k===0?'true':undefined}>{month}월</a>)}</div>
  <button className="tx-next" type="button" aria-label="다음 사진" hidden>→</button>
 </div><span className="tx-say" aria-live="off" aria-atomic="true">11월 조제 기록</span>
 </section>}
export function Pharmacy(){return <section className="tm-stories in-width" aria-labelledby="tm-drugs"><h2 id="tm-drugs">한약, 어떤 모습으로 만나게 될까요?</h2>
 <p className="tx-invite">사진을 누르면 본점 블로그에서 자세히 읽을 수 있습니다.</p>
 <div className="tm-shelf">
 <Post id="224504251805"><span className="tm-story-img"><img src="/clinic-film/herb-a.webp" alt="본점 탕약 파우치와 포장 상자" loading="lazy" width={850} height={638}/></span><strong>탕약을 짓기까지</strong><span>문진부터 한약을 지어 드리기까지</span></Post>
 <Post id="223575619161"><span className="tm-story-img tm-pair"><img src="/clinic-film/pack0.webp" alt="공진단 포장" loading="lazy" width={228} height={144}/><img src="/clinic-film/pack2.webp" alt="경옥고 포장" loading="lazy" width={228} height={144}/></span><strong>공진단과 경옥고</strong><span>두 보약은 어떻게 다를까요?</span></Post>
 <Post id="224097122159"><span className="tm-story-img"><img src="/clinic-film/stick.webp" alt="보폐고 엔오 스틱 세 개" loading="lazy" width={510} height={510}/></span><strong>보폐고 엔오</strong><span>스틱에 담긴 한약과 복용 방법</span></Post>
 </div></section>}
export function FieldNote({page}:{page:string}){
 const items:Record<string,[string,string,string,string,string]>={
 about:['care-hall','본점 치료실 복도','본점 둘러보기','접수대부터 진료실까지, 달라진 공간을 소개합니다.','224325474702'],
 chuna:['','', '허리가 아픈데 왜 골반도 볼까요?','허리 통증과 침·추나 치료를 다룬 원장 글','224471873315'],
 beauty:['','','잡티를 지우기 전, 무엇부터 볼까요?','피부 상태와 색소를 살피는 기준','224500462023']};
 const item=items[page];if(!item)return null;const [image,alt,title,desc,id]=item;
 return <aside className={'in-width tm-field '+(image?'':'tm-minimal')} aria-label="본점 블로그에서 더 읽기">
 {image&&<div className="tm-field-photo"><Post id={id} label="본점 복도 사진과 새단장 이야기"><img width={770} height={1027} loading="lazy" src={'/clinic-film/'+image+'.webp'} alt={alt}/></Post></div>}
 <div><p className="tm-over">본점 블로그</p><h3>{title}</h3><Post id={id}>{desc}</Post>
 {page==='beauty'&&<Post id="224509812443">이기홍 원장의 스킨부스터 책 이야기</Post>}</div></aside>;
}
export function PackageFilm(){return <section className="tm-unbox" id="package" aria-labelledby="tm-box-title">
 <div className="in-width tm-box-layout"><div className="tm-box-copy"><p className="tm-over">포장과 구성</p><h2 id="tm-box-title">맞춤 베개가 집에 도착하면</h2>
 <p>상자를 열면 안내 카드와 내 목선에 맞춰 만든 베개가 들어 있습니다. <strong>베개 커버도 함께 보내드립니다.</strong></p>
 <Post id="224525713114">써비카3D의 구조와 제작 과정 더 보기</Post></div>
 <figure className="tm-box-shot"><video preload="none" controls playsInline muted width={1120} height={800} data-film-src="/clinic-film/unbox.mp4" data-film-poster="/clinic-film/unbox.webp" aria-label="베개 포장 상자를 열고 안내 카드와 베개 본체를 보여주는 무음 영상"/><figcaption>본점에서 촬영한 포장 예시 · 무음</figcaption></figure>
 </div></section>}
export function Mesh(){return <figure className="tm-mesh"><Post id="224525713114" label="써비카3D 내부 격자와 이기홍 원장의 베개 개발 이야기"><img alt="구불구불한 벽이 이어지는 써비카3D 베개 내부 격자" src="/clinic-film/mesh.webp" width={860} height={645} loading="lazy"/><span className="tx-legend"><span>베개 안쪽의 격자 구조 · 복셀바이탈 공식 이미지</span><span className="tx-caption">원장 개발 이야기 ↗</span></span></Post></figure>}

export function FocusStory({page}:{page:string}) {
  if(page==='chuna')return <section className="tx-feature tx-hammer" id="hammer" aria-labelledby="hammer-title">
   <div className="in-width tx-split">
    <Film kind="manual" post="224449265591" source="본점 추나실과 교정용 해머" action="목 통증과 추나 · 원장 글"/>
    <div className="tx-copy"><p className="tx-kicker">추나실에서 쓰는 도구</p><h2 id="hammer-title">이 망치는 어디에 쓰나요?</h2>
     <p>사진 속 파란 망치는 <strong>등과 허리 쪽 척추를 교정할 때</strong> 쓰는 도구입니다. 목을 교정할 때와는 방법이 다릅니다.</p>
     <h3>추나는 세게 받아야 좋을까요?</h3><p>같은 도구를 쓰더라도 척추 상태에 따라 강도를 달리합니다. 아프면 참지 말고 말씀해 주세요. 강도를 낮춰 여러 번에 나눠 하는 편이 나을 때도 있습니다.</p>
     <a className="tx-read" href="#visit-section-5">추나·교정실 둘러보기 <span aria-hidden="true">↓</span></a>
    </div>
   </div></section>;
  if(page==='beauty')return <section className="tx-feature tx-skin" id="skin-guide" aria-labelledby="skin-title"><div className="in-width tx-split">
    <div className="tx-copy"><p className="tx-kicker">잡티를 진료할 때</p><h2 id="skin-title">눈에 띄는 점 하나인가요?<br/>넓게 번진 얼룩인가요?</h2>
     <p>거울을 볼 때 유독 신경 쓰이는 반점이 있나요? 아니면 얼굴 전체에 얼룩덜룩한 부분이 더 눈에 띄나요?</p>
     <p>같은 갈색이라도 <strong>경계가 또렷한 반점과 넓게 퍼진 색소</strong>는 치료 방법이 다를 수 있습니다. 언제 생겼는지, 계절에 따라 진해지거나 옅어지는지도 함께 살핍니다.</p>
     <a className="tx-read" href="#visit-section-5">피부 고민별로 비교하기 <span aria-hidden="true">↓</span></a>
    </div>
    <figure><Post id="224500462023" label="두 가지 잡티 예시와 레이저 시술 전 확인할 점을 원장 글에서 읽기">
      <span className="tx-examples"><span><img src="/clinic-film/spot.webp" alt="경계가 구별되는 작은 갈색 반점 예시" width={440} height={440} loading="lazy"/>또렷한 반점</span><span><img src="/clinic-film/tone.webp" alt="넓은 범위에 퍼진 색소 예시" width={440} height={440} loading="lazy"/>넓게 번진 얼룩</span></span>
      <span className="tx-legend"><span>서로 다른 잡티 예시 · 설명 그림</span><span className="tx-caption">잡티 진료 기준 · 원장 글 ↗</span></span>
    </Post></figure>
  </div></section>;
  if(page==='car-accident')return <section className="tx-feature tx-car" id="first-check" aria-labelledby="car-title"><div className="in-width tx-split">
    <Film kind="consult" post="224447939232" source="본점 접수대부터 치료실까지" action="자동차보험 접수 안내"/>
    <div className="tx-copy"><p className="tx-kicker">자동차보험으로 처음 오실 때</p><h2 id="car-title">접수할 때, 진료받을 때<br/>무엇을 말씀드리면 될까요?</h2>
      <h3>접수대에서는 사고접수번호를</h3><p>보험사에 사고를 접수했다면 접수번호를 알려주세요. 접수 상황에 따라 필요한 절차를 안내합니다.</p>
      <h3>진료실에서는 아프기 시작한 때를</h3><p>어느 방향에서 부딪혔는지, 사고 직후와 다음 날 불편한 곳이 어떻게 달라졌는지 말씀해 주세요.</p>
      <FollowUp/>

    </div></div></section>;
  if(page==='how-to-come')return <section className="tx-feature tx-arrive" id="find-us" aria-labelledby="find-title"><div className="in-width">
     <p className="tx-kicker">경기도 광주시 파발로 187</p><h2 id="find-title">세양빌딩 2층에서 만나요.</h2>
     <Post id="224325474702" label="본점 입구부터 진료실까지 블로그에서 더 보기"><div className="tx-trip">{[['exterior','광주시보건소 앞','건물 위쪽 주황색 간판을 찾으세요.'],['entry','세양빌딩 2층','한의원 이름이 적힌 유리문입니다.'],['lounge-real','본점 접수대','안으로 들어오시면 접수대가 보입니다.']].map(([file,title,help])=><figure key={file}><div className="tx-crop"><img src={'/clinic-film/'+file+'.webp'} width={900} height={675} loading="eager" alt={title}/></div><figcaption><strong>{title}</strong>{help}</figcaption></figure>)}</div>
     <span className="tx-caption">본점 입구부터 진료실까지 블로그에서 더 보기 ↗</span></Post>
   </div></section>;
  return null;
}
