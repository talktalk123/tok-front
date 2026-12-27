// Render-time substitutions only for previously verified clinic links, not writes to the CMS.
import type { CmsBlock, InfoColumnsData, RawHtmlData } from '@/lib/cms/blocks';
export const PILLOW_BLOG = 'https://blog.naver.com/talktalkhani/224525713114';
export const MAIN_PLACE = 'https://m.place.naver.com/hospital/329636626/home';
const mobilePost = 'https://m.blog.naver.com/talktalkhani/224525713114';
const mapQueries = new Set(['경기광주 톡바른경희한의원','경기도 광주시 파발로 187'].map(s=>'https://map.naver.com/p/search/'+encodeURIComponent(s)));
const vendorSources = new Set(['https://www.voxelvital.com/intro','https://www.voxelvital.com/clinics/talkbr-gwangju','https://www.voxelvital.com/clinics',...['224486518089','224508655936','224519996192'].map(n=>'https://m.blog.naver.com/voxelvital/'+n)]);
const officialFilm = 'https://www.youtube.com/watch?v=vRn6TAZx-5c';
const ext = ' target="_blank" rel="noopener noreferrer"';
const link = (url:string,label:string) => '<a href="'+url+'"'+ext+'>'+label+'</a>';

// Keep citations as text. Never put a vendor's name on a link to a different source.
export function articleChannels(slug:string,html:string){
 if(slug==='cervica-fit-support')return html;
 const pillow=['cervica-when-to-measure','cervica-scan-locations','cervica3d-custom-pillow-gwangju'].includes(slug);
 let result=slug==='cervica3d-custom-pillow-gwangju' ? html.replace('지금 베개로 뒤통수도 목도 편하다면 굳이 바꾸실 필요가 없습니다. ', '') : html;
 if(pillow){
   const oldFilm='<p><a href="'+officialFilm+'"><strong>써비카3D 공식 소개 영상 보기 · 30초</strong></a> (복셀바이탈 제공, 인공지능 연출 이미지 포함)</p>';
   result=result.replace(oldFilm,'<p>'+link(PILLOW_BLOG,'<strong>본점 블로그에서 베개 설명 읽기</strong>')+'</p>');
 }
 return result.replace(/<a href="([^"]+)">([^<>]+)<\/a>/g,(raw,url:string,label:string)=>{
  if(mapQueries.has(url))return link(MAIN_PLACE,label);
  if(!pillow)return raw;
  if(url===mobilePost)return link(PILLOW_BLOG,label);
  if(vendorSources.has(url))return '<span>'+label+'</span>';
  return raw;
 });
}

export function clinicBlock(block:CmsBlock):CmsBlock {
 if(block.type==='info-columns'){
    const info=block.data as InfoColumnsData, pane=info.right;
    if(pane?.kind!=='map'||!pane.links?.some(l=>l.href===MAIN_PLACE))return block;
    const links=pane.links.map(l=>l.href===MAIN_PLACE?{...l,label:'본점 네이버 플레이스'}:l.href==='https://map.kakao.com/?q='+encodeURIComponent('경기도 광주시 파발로 187')?{...l,label:'본점 블로그에서 공간 보기',href:'https://blog.naver.com/talktalkhani/224325474702'}:l);
    return {...block,data:{...info,right:{...pane,links}}};
 }
 if(block.type!=='raw-html')return block;
 const raw=block.data as RawHtmlData;
 if(!raw.html?.includes('id="pillow"'))return block;
 const cmsPicture='https://voxelvital.com/images/hero_cervica.webp';
 const html=raw.html
   .replace(/<div class="tbr-pillow-visual">(<img [^>]+>)<\/div>/,(text,picture:string)=>picture.includes(cmsPicture)?'<div class="tbr-pillow-visual"><a class="tx-pillow-photo" href="'+PILLOW_BLOG+'"'+ext+' aria-label="써비카3D 베개 설명을 본점 블로그에서 읽기 (새 탭)">'+picture.replace(cmsPicture,'/clinic-film/hero_cervica.webp')+'</a></div>':text)
   .replace('<a style="text-decoration:underline" href="'+officialFilm+'"'+ext+'>30초 공식 소개 영상 보기</a> · ','')
   .replace('href="https://www.voxelvital.com/intro"','href="'+PILLOW_BLOG+'"');
 return {...block,data:{...raw,html}};
}
