import Link from 'next/link';
import type { ReactNode } from 'react';
import { PILLOW_BLOG } from '@/lib/clinicChannels';
import { journalPaths as path } from './journalPaths';

// Published images and public material only. Essential information also exists as text.
const lists = {
  clinic: [960,640,14,'본점 한약 조제 기록, 교정 도구, 피부미용 장비와 접수 공간',['한약 조제 기록','추나실 교정 도구','피부미용 장비','본점 접수대']],
  packs: [864,576,9.6,'본점 블로그의 한약 파우치와 포장 예시',['탕약 파우치','한약 포장 상자','뚜껑 달린 파우치']],
  manual: [960,660,10.2,'본점 추나실의 파란 해머와 교정 공간',['교정용 해머','본점 추나·교정실','교정 도구 상세']],
  consult: [924,616,12,'접수대부터 치료실까지 본점의 실제 공간',['본점 대기실','접수대','치료실 복도','치료 공간']],
  author: [936,624,10,'강의 준비부터 스킨부스터 책을 펴내기까지, 이기홍 원장 블로그 삽화',['강의 자료 교정','스킨부스터 스터디','첫 책 출간']],
  design: [960,540,12.8,'복셀바이탈의 스캔, 설계, 격자 출력과 내부 구조 설명 이미지. 연출 포함',['목선 스캔','맞춤 설계','격자 출력','베개 안쪽 구조']],
} as const;
const blog='https://blog.naver.com/talktalkhani/';
export function Film({kind,post,action,source}:{kind:keyof typeof lists;post?:string;action?:string;source:string}) {
 const [width,height,duration,label,cuts]=lists[kind]; const file='/clinic-film/log-'+kind;const link=post ? blog+post : kind==='design'?PILLOW_BLOG:'';
 return <figure className={'jr-film jr-'+kind} data-cinema={kind} data-cuts={JSON.stringify(cuts)} data-span={duration}>
  <div className="jr-screen">
   <div className="jr-media" style={{aspectRatio:width+'/'+height}}>
    <img loading="lazy" width={width} height={height} src={file+'.webp'} alt={label}/>
    <video aria-label={label+' · 무음'} controls playsInline muted loop preload="none" width={width} height={height} data-film-poster={file+'.webp'} data-film-src={file+'.mp4'} />
   </div>
   <div className="jr-playbar" hidden>
    <button type="button" className="jr-toggle" aria-label={label+' 영상 재생'} data-name={label} data-paused="true"><i aria-hidden="true"/><span>재생</span></button>
    <span className="jr-cut" aria-hidden="true">{cuts[0]}</span><span className="jr-clock" aria-hidden="true"/>
    <span className="jr-line" aria-hidden="true"><i/></span>
   </div>
  </div>
  <figcaption><span>{source}</span>{link&&<a className="jr-destination" href={link} target="_blank" rel="noopener noreferrer" aria-label={action+' (새 탭)'}>{action} <span aria-hidden="true">↗</span></a>}</figcaption>
 </figure>;
}
function Reading({to,tag,title,children}:{to:string;tag:string;title:string;children?:ReactNode}) {
 const lead=<><span className="jr-tag">{tag}</span><span className="jr-words"><strong>{title}</strong>{children&&<span>{children}</span>}</span><span aria-hidden="true" className="jr-arrow">{to.startsWith('/')?'→':'↗'}</span></>;
 return to.startsWith('/')?<Link className="jr-entry" href={to}>{lead}</Link>:<a className="jr-entry" href={to} rel="noopener noreferrer" target="_blank">{lead}<span className="jr-sr"> (본점 블로그 새 탭)</span></a>;
}
export function ClinicDesk(){return <section className="jr-block jr-home tb-width" id="inside-clinic" aria-labelledby="jr-home-title">
  <div className="jr-lead"><p className="jr-kicker">톡바른경희한의원 본점</p><h2 id="jr-home-title">진료실에서 만나는 질문들</h2></div>
  <Film kind="clinic" source="본점 조제 기록과 진료 공간 · 사진 영상"/>
  <div className="jr-list">
   <Reading tag="한약" title="똑같이 땀이 많아도 처방이 다를까요?" to="/medicine#prescriptions" />
   <Reading tag="추나" title="추나실의 파란 망치는 어디에 쓰나요?" to="/chuna#hammer" />
   <Reading tag="피부" title="점처럼 보이는 잡티와 넓게 퍼진 얼룩, 치료가 다를까요?" to="/beauty#skin-guide" />
   <Reading tag="교통사고" title="사고 다음 날 더 아프면 어떤 점을 알려야 할까요?" to="/car-accident#first-check" />
  </div>
 </section>}
export function Cases(){return <section className="jr-block jr-cases" id="prescriptions" aria-labelledby="jr-case-title"><div className="in-width jr-spread">
 <div className="jr-lead"><p className="jr-kicker">본점 한약 처방 사례 4편</p><h2 id="jr-case-title">똑같이 땀이 많아도<br/>처방은 왜 달랐을까요?</h2>
 <p>더운 곳에서 일한 뒤 어지러운 분과 밤마다 땀이 나서 잠을 설치는 분. 두 분 모두 땀이 고민이었지만, 함께 살펴야 할 증상은 달랐습니다.</p><a href="#monthly" className="jr-textlink">월별 조제 영상 보기 <span aria-hidden="true">↑</span></a></div>
 <div className="jr-list">
 <Reading tag="낮의 땀" title="야외에서 일한 뒤 어지럽고 명치가 답답할 때" to={path[7]}>땀을 흘린 뒤 기운이 얼마나 떨어지는지, 식사량은 어떻게 달라졌는지 살폈습니다.</Reading>
 <Reading tag="밤의 땀" title="자다가 자주 깨고 입이 마를 때" to={path[11]}>맥과 혀, 배를 살피고 열감과 속이 막힌 느낌을 덜어 주는 데 더 무게를 뒀습니다.</Reading>
 <Reading tag="허리 통증" title="넘어진 뒤 허리와 엉치가 아프고 배도 빵빵할 때" to={path[4]}>통증과 함께 나타난 복부 팽만에 왜 더 비중을 두었는지 설명합니다.</Reading>
 <Reading tag="여드름" title="라면을 먹고 나면 이마에 여드름이 올라올 때" to={path[9]}>성장기 얼굴의 열감과 함께 배변 상태를 확인한 이유입니다.</Reading>
 </div></div></section>}
export function BookStory(){return <section className="jr-block jr-author-story" aria-labelledby="jr-author-title" id="book-story"><div className="in-width jr-spread">
  <div className="jr-lead"><p className="jr-kicker">이기홍 원장의 스킨부스터 이야기</p><h2 id="jr-author-title">함께 공부하던 자료가<br/>한 권의 책이 됐습니다.</h2>
   <p>스킨부스터 성분과 쓰임을 정리한 자료로 동료 한의사들과 공부했습니다. 그 자료를 다듬어 쓴 책이 『피부미용진료를 위한 EBS』입니다.</p>
   <p>2026년 K-MEX 보수교육에서는 스킨부스터를 고르는 기준과 유효성분을 전달하는 방법을 강의했습니다.</p></div>
   <Film kind="author" source="본점 블로그 삽화 · 집필 과정" post="224509812443" action="원장 글 읽기"/>
 </div></section>}
export function TreatmentReads({page}:{page:string}) {
 if(page==='chuna')return <section className="jr-block jr-small in-width" aria-labelledby="jr-pain-title" id="pain-reads"><div className="jr-spread">
 <div className="jr-lead"><p className="jr-kicker">목과 허리 · 원장 글과 처방 사례</p><h2 id="jr-pain-title">어떤 동작에서 아프세요?</h2><p>고개를 돌릴 때와 오래 앉았다 일어설 때, 진료실에서 확인하는 움직임이 다릅니다.</p></div>
 <div className="jr-list"><Reading tag="목·어깨" title="목을 돌릴 때 어디가 불편하세요?" to={blog+'224449265591'}>어깨와 등은 함께 움직이는지, 팔까지 저린지 살펴봅니다.</Reading>
 <Reading tag="허리·골반" title="허리가 아픈데 왜 골반도 볼까요?" to={blog+'224471873315'}>골반과 고관절의 움직임, 엉덩이 근육의 긴장까지 함께 봅니다.</Reading>
 <Reading tag="한약 사례" title="넘어진 뒤 허리가 아픈데, 왜 배를 짚어 봤을까요?" to={path[4]}>허리와 엉치가 아파 잠들기 어려웠던 분입니다. 배가 빵빵하고 가스가 나오지 않는 점이 처방을 정하는 데 중요했습니다.</Reading></div></div></section>;
 if(page==='beauty')return <section className="jr-block jr-small in-width" aria-labelledby="jr-derm-title" id="skin-reads"><div className="jr-spread">
 <div className="jr-lead"><p className="jr-kicker">피부 진료 · 본점 자료실</p><h2 id="jr-derm-title">피부 고민에 따라<br/>무엇부터 확인할까요?</h2><p>잡티는 언제부터 진해졌는지, 여드름은 어느 때 더 올라오는지 여쭙습니다. 레이저 시술을 앞두셨다면 다음 날 일정도 함께 알려 주세요.</p><a className="jr-textlink" href={blog+'224500462023'} target="_blank" rel="noopener noreferrer">피부 상태와 색소를 살피는 기준 <span aria-hidden="true">↗</span><span className="jr-sr"> (본점 블로그 새 탭)</span></a></div>
 <div className="jr-list"><Reading tag="색소" title="피코하이 300을 들이기 전, 어떤 차이를 봤나요?" to={path[3]}/><Reading tag="회복 기간" title="다음 날 출근해도 될까요? 화장은요?" to={path[10]}/><Reading tag="편평사마귀" title="작은 사마귀가 많아도 비용은 같을까요?" to={path[14]}/><Reading tag="한약 사례" title="이마 여드름이 고민인데, 왜 배변 습관을 물었을까요?" to={path[9]}>라면을 먹은 뒤 여드름이 더 올라오던 학생입니다. 매일 화장실에 가지만 변이 딱딱하다는 점도 살폈습니다.</Reading></div></div></section>;
 return null;
}
export function Packs(){return <section className="jr-block jr-pack-block in-width" aria-labelledby="jr-packs-title" id="herb-packs"><div className="jr-spread">
  <Film kind="packs" source="본점 블로그의 한약 포장 예시" post="224504251805" action="11월 조제 글"/>
  <div className="jr-lead"><p className="jr-kicker">한약을 받아 보시면</p><h2 id="jr-packs-title">다음 진료에서는<br/>무엇을 다시 볼까요?</h2><p>한약을 지을 때 맥과 혀, 배를 살핀 이유와 처방 방향을 설명서에 적어 드립니다. 다음 진료에서는 잠을 얼마나 깊이 주무셨는지, 식사 뒤 더부룩함은 어땠는지처럼 처음 불편했던 점을 다시 확인합니다.</p><a className="jr-textlink" href="#visit-section-4">한약 설명서 예시 보기 <span aria-hidden="true">↑</span></a></div>
 </div></section>}
export function FollowUp(){return <div className="jr-follow"><h3>허리가 아프다면, 언제 더 아프세요?</h3><p>의자에서 일어설 때와 아침에 잠에서 깰 때를 나눠 여쭙습니다. 다음 진료에서도 같은 동작을 할 때 통증과 움직이는 범위가 어떻게 달라졌는지 살핍니다.</p><Link className="jr-textlink" href={path[13]}>사고 후 검사와 치료 간격 알아보기 <span aria-hidden="true">→</span></Link></div>}
