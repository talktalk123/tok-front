import type { CmsBlock, InfoColumnsData } from '@/lib/cms/blocks';
import { MAIN_PLACE } from '@/lib/clinicChannels';
import { InfoColumnsBlock, RenderBlock } from './cms/BlockRenderer';

// Only the public, verified Pabal-ro panel. Fall back on any CMS location change.
export default function ClinicLocation({block}:{block:CmsBlock}) {
  const d = block.data as InfoColumnsData;
  const p = d.right;
  if (block.type !== 'info-columns' || p?.kind !== 'map' ||
      p.title !== '톡바른경희한의원 본점' || p.addressLines?.join(' ') !== '경기도 광주시 파발로 187 세양빌딩 2층' ||
      !p.links?.some(l=>l.href===MAIN_PLACE)) return <RenderBlock block={block}/>;
  const map = <div className="tx-locator">
    <div className="tx-map-view">
      <a className="tx-map-link" href="https://m.place.naver.com/hospital/329636626/location" target="_blank" rel="noopener noreferrer" aria-label="네이버 지도 열기: 톡바른경희한의원 본점 위치 (새 탭)">
        <img src="/clinic-film/pabal-187-parking.webp" alt="광주시보건소 앞 교차로와 공설운동장 사이, 파발로 187 본점 주변 주차 안내" width={640} height={528} loading="lazy" decoding="async"/>
        <span className="tx-pin" aria-hidden="true"><b>톡바른경희한의원</b></span>
        <span className="tx-park tx-stadium" aria-hidden="true"><i>P</i><span>공설운동장 <b>무료 구역</b></span></span>
        <span className="tx-park tx-street" aria-hidden="true"><i>P</i><span>노상 <b>무료</b></span></span>
        <span className="tx-park tx-building" aria-hidden="true"><i>P</i><span>건물 <b>협소</b></span></span>
        <span className="tx-park tx-health" aria-hidden="true"><i>P</i><span>보건소 <b>유료</b></span></span>
        <span className="tx-map-open">네이버 지도 열기 <span aria-hidden="true">↗</span></span>
      </a>
      <a className="tx-map-origin" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" aria-label="지도 출처 OpenStreetMap 및 이용 조건 (새 탭)">© OpenStreetMap</a>
    </div>
    <div className="tx-parking-guide">
      <p><b>가까운 무료 주차</b><span>맞은편 버스정류장 옆 공설운동장 무료 구역</span></p>
      <p><b>대로변 무료 주차</b><span>주차선이 그어진 공영주차 구획만 이용해 주세요.</span></p>
      <span className="sr-only">본점 건물 주차장은 협소합니다. 광주시보건소 주차장은 유료입니다.</span>
    </div>
    <div className="tx-map-detail">
      <h3>{p.title}</h3>
      <p>{p.addressLines.join(' ')}</p>
      {p.sub && <p>{p.sub}</p>}
      <div>{p.links.map(link=><a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>
    </div>
  </div>;
  return <InfoColumnsBlock d={d} rightPanel={map}/>;
}
