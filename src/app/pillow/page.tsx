import { Film } from '@/components/motion/Journal';
import { PILLOW_BLOG, MAIN_PLACE } from '@/lib/clinicChannels';
import { PackageFilm, Mesh } from '@/components/motion/Stories';
import MotionLayer from '@/components/motion/MotionLayer';
import '@/components/inside/inside.css';
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "경기광주 써비카3D 맞춤형베개 | 가격·측정·주문",
  description: "톡바른경희한의원 이기홍 원장이 개발에 참여한 복셀바이탈 써비카3D 맞춤형베개. 경기광주 본점에서 상담·스캔·제작·배송 포함 33만 원에 주문하실 수 있습니다.",
  alternates: { canonical: "/pillow" },
};

const steps = [
  { number: "01", title: "3D 스캔", description: "뒤통수와 목, 어깨가 이어지는 윤곽을 비접촉 방식으로 측정합니다." },
  { number: "02", title: "AI 분석", description: "목의 각도와 좌우 균형을 분석합니다. 본점에서 별도 스캔 비용 없이 자세 분석 리포트를 제공합니다." },
  { number: "03", title: "1:1 설계", description: "복셀바이탈에서 머리가 놓이는 깊이와 목을 받치는 곡선을 한 분씩 설계합니다." },
  { number: "04", title: "3D 프린팅", description: "외형과 내부 격자를 함께 출력하고 열처리 마감과 검수를 거쳐 집으로 배송합니다." },
];

const features = [
  { title: "내 목선에 맞춘 곡선", description: "뒤통수부터 목, 어깨까지 비접촉으로 측정합니다. 지금 베개에서 그대로 두고 싶은 자리와 바꾸고 싶은 자리를 상담할 때 알려 주세요." },
  { title: "3구역 자이로이드 구조", description: "격자 벽의 두께와 간격을 달리합니다. 뒤통수 무게는 넓게 나눠 받고 목덜미는 탄탄하게 받칩니다. 측면 공간은 충격을 흡수하고 공기를 통하게 합니다." },
  { title: "TPU 소재", description: "탄성이 있는 TPU 한 가지로 접착제 없이 출력합니다. 격자 사이로 물이 통과하기 때문에 커버뿐 아니라 본체도 물로 헹굴 수 있습니다." },
];

export default function PillowPage() {
  return (
    <>
      <a className="in-skip" href="#order">주문 방법으로 바로가기</a>
      <Navbar activePage="/pillow" />
      <div className="in-site in-product">
      <MotionLayer />
        <header className="bg-gradient-to-br from-orange-50 via-white to-stone-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-sm font-bold text-orange-700 tracking-widest uppercase mb-4">경기광주 본점 · 정식 판매 중</p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-stone-900 mb-5" style={{ wordBreak: "keep-all" }}>내 목선에 맞춰 만드는<br /><span className="text-primary">써비카3D 맞춤형베개</span></h1>
              <p className="text-base md:text-lg leading-8 text-stone-600 max-w-xl" style={{ wordBreak: "keep-all" }}>뒤통수는 편한데 목 뒤만 허전하신가요? 목을 받치려고 베개를 높이면 뒤통수도 같이 올라갑니다. 써비카3D는 머리가 들어가는 깊이와 목이 받쳐지는 곡선을 따로 맞춥니다.</p>
              <p className="mt-6 inline-block rounded-xl bg-white border border-orange-100 px-5 py-4 text-sm leading-7 text-stone-600"><strong>한 개 33만 원</strong> · 상담부터 측정, 제작, 배송까지 포함<br />다른 치료 없이 베개만 맞추셔도 됩니다.</p>
              <div className="mt-5 flex flex-wrap gap-3"><a href="tel:0317670075" className="rounded-full bg-stone-900 text-white font-bold px-6 py-3">측정 문의 031-767-0075</a><a href="#order" className="rounded-full border border-stone-300 px-6 py-3 font-bold">주문 방법</a></div>
            <div className="jr-add jr-paths"><a href="#order">맞춤 제작 영상</a><a href="#package">상자 개봉 영상</a></div>
            </div>
            <figure className="rounded-3xl overflow-hidden bg-stone-100">
              <a href={PILLOW_BLOG} target="_blank" rel="noopener noreferrer" aria-label="써비카3D 제품 이미지와 본점 블로그 베개 설명 (새 탭)" title="본점 블로그에서 베개 설명 읽기" className="tx-pillow-photo"><img width={1600} height={894} fetchPriority="high" src="/clinic-film/hero_cervica.webp" alt="복셀바이탈 써비카 맞춤 베개 공식 제품 이미지" className="w-full h-auto" /></a>
              <figcaption className="px-4 py-3 text-xs text-stone-500 bg-white">이미지 출처: 복셀바이탈 공식 웹사이트</figcaption>
            </figure>
          </div>
        </header>
        <nav className="in-guide" aria-label="맞춤 베개 안내"><div className="in-width"><a href="#development">개발 이야기</a><a href="#order">측정과 주문</a><a href="#pillow-questions">자주 묻는 질문</a><a href="/how-to-come">방문 안내</a></div></nav>
        <section id="development" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <p className="text-sm font-bold text-primary tracking-widest uppercase mb-3">개발 이야기</p>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-4">이기홍 원장이 베개 개발에 참여한 이유</h2>
            <p className="text-base md:text-lg leading-8 text-stone-600 max-w-3xl mb-10" style={{ wordBreak: "keep-all" }}>톡바른경희한의원 이기홍 원장은 복셀바이탈 정성주 대표와 약 2년간 써비카3D 개발에 참여했습니다. 정성주 대표가 3D 설계를 맡고 이 원장은 똑바로 누웠을 때 어디를 어떤 각도로 받쳐야 편한지 의견을 냈습니다. 초기 시제품은 목을 잘 받쳤지만 너무 딱딱해 베고 자기 힘들었습니다. 목은 받쳐 주되 뒤통수는 배기지 않도록 구조를 열 번쯤 바꿨습니다.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {features.map((item) => <article key={item.title} className="rounded-2xl border border-stone-100 bg-stone-50 p-6 md:p-8"><h3 className="text-lg font-bold text-stone-900 mb-3">{item.title}</h3><p className="text-base leading-7 text-stone-600" style={{ wordBreak: "keep-all" }}>{item.description}</p></article>)}
            </div>
          </div>
        </section>
        <Mesh/>
        <section id="order" className="py-16 md:py-24 bg-stone-50 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <p className="text-sm font-bold text-primary tracking-widest uppercase mb-3">주문과 제작</p>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-4">본점에 처음 오시면 어떻게 진행할까요?</h2>
            <p className="text-base leading-7 text-stone-600 mb-10">먼저 체형을 살피고 불편한 곳을 상담합니다. 그다음 제작에 쓸 목선을 측정합니다. 약 1분은 방문 전체가 아니라 스캔에 걸리는 시간입니다.</p>
            <div className="jr-design-spread">
            <Film kind="design" source="복셀바이탈 공식 이미지 · 연출 포함" action="본점 블로그에서 보기"/>
            <div className="jr-design-text grid sm:grid-cols-2 gap-4">
              {steps.map((step) => <article key={step.number} className="bg-white border border-stone-100 rounded-2xl p-6"><p className="text-2xl font-bold text-primary mb-4">{step.number}</p><h3 className="text-lg font-bold text-stone-900 mb-3">{step.title}</h3><p className="text-base leading-7 text-stone-600" style={{ wordBreak: "keep-all" }}>{step.description}</p></article>)}
            </div>
            </div>
            <a href={PILLOW_BLOG} className="tx-pill-steps mt-6 grid sm:grid-cols-3 gap-4" target="_blank" rel="noopener noreferrer" aria-label="스캔과 맞춤 제작 과정을 본점 블로그에서 읽기 (새 탭)">{["step1", "step3", "step4"].map((src, i) => <figure key={src}><img src={`/clinic-film/${src}.webp`} alt={["3D 스캔", "개인별 곡선 설계", "격자 출력"][i]} width={1200} height={i===0?896:670} loading="lazy" className="rounded-2xl w-full h-auto" /></figure>)}</a>
            <p className="mt-2 text-xs text-stone-600">복셀바이탈 공식 공정 안내 이미지 · 연출 이미지 포함</p>
            <p className="mt-6 text-base leading-7 text-stone-600">측정 후 문자로 결제 링크를 보내 드립니다. 결제부터 자택 수령까지 약 일주일을 목표로 하며 제작과 배송 사정에 따라 달라질 수 있습니다.</p>
          </div>
        </section>
        <PackageFilm/>
        <section id="pillow-questions" className="max-w-5xl mx-auto px-5 py-16" style={{wordBreak:'keep-all'}}>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">주문 전에 자주 묻는 질문</h2>
          <details className="border-b border-stone-200 py-5"><summary className="font-bold cursor-pointer text-lg">다른 치료 없이 베개만 맞출 수 있나요?</summary><p className="mt-3 leading-8 text-stone-700">네. 전화로 측정할 시간을 확인하고 사용하실 분이 직접 방문해 주세요. 베개 상담과 체형 측정, 스캔, 맞춤 제작과 자택 배송까지 포함해 한 개 33만 원입니다. 다른 치료를 받으실 필요는 없습니다.</p></details>
          <details className="border-b border-stone-200 py-5"><summary className="font-bold cursor-pointer text-lg">옆으로 자는데 괜찮을까요?</summary><p className="mt-3 leading-8 text-stone-700">커버를 씌우고 천장을 보고 바로 누워 쓰는 제품입니다. 주로 옆으로 주무시거나 집에서 높이를 자주 바꾸고 싶다면 이 점부터 고려하세요. 완성된 뒤에는 높이나 모양을 다시 조절할 수 없습니다.</p></details>
          <details className="border-b border-stone-200 py-5"><summary className="font-bold cursor-pointer text-lg">추나 치료 중에는 언제 측정하나요?</summary><p className="mt-3 leading-8 text-stone-700">치료 횟수보다 요즘 편한 받침 위치가 달라지고 있는지가 중요합니다. 목이나 등의 상태가 변하고 있다면 측정을 조금 미룰지 담당 원장과 상의하세요.</p></details>
          <details className="border-b border-stone-200 py-5"><summary className="font-bold cursor-pointer text-lg">부모님 선물이라면 자녀만 와도 되나요?</summary><p className="mt-3 leading-8 text-stone-700">부모님께서 직접 측정받으셔야 합니다. 자녀분의 동행은 선택입니다. 두 분께 한 개씩 선물하시면 두 분의 목선을 각각 측정합니다.</p></details>
          <details className="border-b border-stone-200 py-5"><summary className="font-bold cursor-pointer text-lg">본체도 물로 씻을 수 있나요?</summary><p className="mt-3 leading-8 text-stone-700">커버는 세탁 표시를 따르고 본체는 미지근한 물로 가볍게 헹군 뒤 통풍이 잘되는 그늘에서 속까지 말려 주세요. 열에 변형될 수 있어 건조기나 드라이어 열풍은 피하세요.</p></details>
          <details className="border-b border-stone-200 py-5"><summary className="font-bold cursor-pointer text-lg">받은 베개가 불편하면요?</summary><p className="mt-3 leading-8 text-stone-700">억지로 참고 사용하지 마세요. 어느 자세에서 어디가 불편한지 주문하신 지점에 알려 주세요. 제품 확인이 필요하면 복셀바이탈로 연결해 드립니다. 통증이 지속되거나 악화하면 제품 문의와 별도로 진료를 받으세요.</p></details>
          <p className="mt-5 text-sm leading-7 text-stone-600">써비카3D는 의료기기가 아닙니다.</p>
          <div className="mt-10 bg-orange-50 rounded-3xl p-6 md:p-10">
            <h2 className="text-2xl font-bold mb-3">톡바른경희한의원 경기광주 본점</h2>
            <p className="leading-7">경기도 광주시 파발로 187 세양빌딩 2층 · 광주시보건소 앞<br />베개를 쓰실 분이 방문하실 수 있는 시간을 먼저 문의해 주세요.</p>
            <div className="flex flex-wrap gap-3 my-5"><a className="bg-stone-900 text-white rounded-full font-bold px-5 py-3" href="tel:0317670075">전화 031-767-0075</a><a className="px-4 py-3 underline" href="/how-to-come">위치·진료시간</a></div>
            <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold underline"><a href={PILLOW_BLOG} target="_blank" rel="noopener noreferrer">본점 블로그에서 베개 설명 읽기</a><a href={MAIN_PLACE} target="_blank" rel="noopener noreferrer">본점 네이버 플레이스</a></div>
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
