import ClinicPhoto from '@/components/ClinicPhoto';
// Reviewed editorial sections only. Site data, metadata, navigation and remaining blocks are rendered by the application.

export function Opening() {
  return (<header className={"id28"} aria-labelledby={"id28-title"}>
    <div className={"id28-meta"}>
    <div className={"id28-place"}>
    <h1 id={"id28-title"}><span className={"id28-long"}>톡바른경희한의원 </span><span className={"id28-town"}>경기광주 </span>본점</h1><p><span className={"id28-local"}>경기광주 탄벌동 · </span>광주시보건소 앞 세양빌딩 2층</p></div>
    <div className={"id28-contact"}>
    <a className={"id28-time"} href={"/how-to-come#visit-section-1"}><span>평일 오전 9시부터 저녁 8시까지</span><strong>전체 진료시간 <i aria-hidden={"true"}>›</i></strong></a>
    <div className={"id28-cta"}>
    <a className={"id28-reserve"} href={"https://booking.naver.com/booking/13/bizes/1171309"} rel={"noopener noreferrer"} target={"_blank"}>네이버 예약<span aria-hidden={"true"}>↗</span></a>
    <a className={"id28-tel"} href={"tel:031-767-0075"}>전화 031-767-0075</a>
    <a className={"id28-park"} href={"/how-to-come#visit-section-2"}>위치·주차</a></div></div></div>
    <div className={"id28-pictures"}>
    <section className={"id28-directors"} aria-label={"두 원장과 본점 진료 영상"}>
    <button type={"button"} className={"id28-play"} aria-controls={"id28-film"} aria-label={"본점 소개 영상 재생"} aria-describedby={"id28-description"}><span className={"id28-stage"}><ClinicPhoto file="identity28"><img className={"id28-still"} src={"/clinic-film/identity28.webp"} width={"1280"} height={"800"} alt={"이기홍 원장과 정규진 원장 사진"} fetchPriority={"high"} /></ClinicPhoto>
    <video id={"id28-film"} muted playsInline preload={"none"} width={"1280"} height={"800"} aria-hidden={"true"} tabIndex={-1}></video><span className={"id28-progress"} aria-hidden={"true"}></span></span><span className={"id28-playlabel"}><i aria-hidden={"true"}></i><span>본점 영상</span></span></button>
    <div className={"id28-byline"}><span className={"id28-who"}>
    <a href={"/about#visit-section-1"} aria-label={"이기홍 원장 소개"}>이기홍<span className={"id28-honor"}> 원장</span></a><span aria-hidden={"true"}>·</span>
    <a href={"/about#visit-section-3"} aria-label={"정규진 원장 소개"}>정규진<span className={"id28-honor"}> 원장</span></a></span><span className={"id28-track"} hidden></span></div>
    <p className={"id28-hidden"} id={"id28-description"}>15.5초 동안 본점 사진을 이어 보여주는 무음 영상입니다. 두 원장, 진료실 복도, 본점 진료실, 가까이서 본 피부 장비, 통증 치료실, 한약 상자와 파우치, 두 원장 순서로 한 번 재생됩니다.</p><span className={"id28-hidden id28-feedback"} role={"status"}></span></section>
    <a className={"id28-feature id28-devices"} href={"/beauty#visit-section-4"} aria-label={"레이저·피부 장비 사진과 진료 안내"}><span className={"id28-view"}><ClinicPhoto file="home-clinic-skin-hd"><img src={"/clinic-film/home-clinic-skin-hd.webp"} width={"1600"} height={"1200"} alt={"여러 대의 장비가 함께 놓인 본점 피부미용 진료실"} fetchPriority={"high"} /></ClinicPhoto></span><span className={"id28-legend"}><strong>레이저·피부 장비</strong><i aria-hidden={"true"}>→</i></span></a>
    <a className={"id28-feature id28-hammer"} href={"/chuna#hammer"} aria-label={"추나로 다루는 통증과 비용, 본점 교정 도구 보기"}><span className={"id28-view"}><ClinicPhoto file="hammer"><img src={"/clinic-film/hammer.webp"} width={"1350"} height={"1013"} alt={"본점 추나대 앞에 놓인 파란 망치와 교정 도구"} fetchPriority={"high"} /></ClinicPhoto></span><span className={"id28-legend"}><strong>추나실의 파란 망치</strong><i aria-hidden={"true"}>→</i></span></a></div></header>);
}

export function Choices() {
  return (
    <section className={"id28-doors"} id={"care-start"} tabIndex={-1} aria-labelledby={"id28-question"}>
    <div className={"id28-paths"}>
    <h2 id={"id28-question"}>어떤 고민으로 <br />오셨나요?</h2>
    <div className={"id28-options"}>
    <a href={"/medicine"}><b>한약·보약</b><span>피로·수면·소화</span></a>
    <a href={"/chuna"}><b>추나·통증</b><span>목·어깨·허리·골반</span></a>
    <a href={"/car-accident"}><b>교통사고 후</b><span>통증·저림·불편감</span></a>
    <a href={"/beauty"}><b>피부 고민</b><span>잡티·홍조·피부결</span></a>
    <a className={"id28-pp"} href={"https://blog.naver.com/talktalkhani/224525713114"} rel={"noopener noreferrer"} target={"_blank"}><b>맞춤 베개</b><span>써비카3D · 본점 블로그</span><i aria-hidden={"true"}>↗</i></a>
   </div></div></section>);
}

export function Desk() {
  return (
    <section className={"jr-block jr-home tb-width"} id={"inside-clinic"} aria-labelledby={"jr-home-title"}>
    <div className={"jr-lead"}>
    <p className={"jr-kicker"}>톡바른경희한의원 본점</p>
    <h2 id={"jr-home-title"}>진료실에서 만나는 질문들</h2></div>
    <figure className={"jr-film jr-clinic"} data-cinema={"clinic"} data-first-manual={""} data-cuts={"[\"한약 조제 기록\",\"추나실 교정 도구\",\"피부미용 장비\",\"본점 접수대\"]"} data-span={"14"}>
    <div className={"jr-screen"}>
    <div className={"jr-media"} style={{aspectRatio:"960/640"}}><img loading={"lazy"} width={"960"} height={"640"} src={"/clinic-film/log-clinic.webp"} alt={"본점 한약 조제 기록, 교정 도구, 피부미용 장비와 접수 공간"} />
    <video aria-label={"본점 한약 조제 기록, 교정 도구, 피부미용 장비와 접수 공간 · 무음"} controls playsInline muted loop preload={"none"} width={"960"} height={"640"} data-film-poster={"/clinic-film/log-clinic.webp"} data-film-src={"/clinic-film/log-clinic.mp4"}></video></div>
    <div className={"jr-playbar"} hidden>
    <button type={"button"} className={"jr-toggle"} aria-label={"본점 한약 조제 기록, 교정 도구, 피부미용 장비와 접수 공간 영상 재생"} data-name={"본점 한약 조제 기록, 교정 도구, 피부미용 장비와 접수 공간"} data-paused={"true"}><i aria-hidden={"true"}></i><span>재생</span></button><span className={"jr-cut"} aria-hidden={"true"}>한약 조제 기록</span><span className={"jr-clock"} aria-hidden={"true"}></span><span className={"jr-line"} aria-hidden={"true"}><i></i></span></div></div><figcaption><span>본점 조제 기록과 진료 공간 · 사진 영상</span></figcaption></figure>
    <div className={"jr-list"}>
    <a className={"jr-entry"} href={"/medicine#prescriptions"}><span className={"jr-tag"}>한약</span><span className={"jr-words"}><strong>똑같이 땀이 많아도 처방이 다를까요?</strong></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a>
    <a className={"jr-entry"} href={"/chuna#hammer"}><span className={"jr-tag"}>추나</span><span className={"jr-words"}><strong>추나는 어디에 도움이 되고, 한 번에 얼마인가요?</strong></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a>
    <a className={"jr-entry"} href={"/beauty#skin-guide"}><span className={"jr-tag"}>피부</span><span className={"jr-words"}><strong>점처럼 보이는 잡티와 넓게 퍼진 얼룩, 치료가 다를까요?</strong></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a>
    <a className={"jr-entry"} href={"/car-accident#first-check"}><span className={"jr-tag"}>교통사고</span><span className={"jr-words"}><strong>처음엔 목이 아팠는데, 이젠 허리가 더 아파요. 치료도 달라지나요?</strong></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a></div></section>);
}

export function Intake() {
  return (
    <section className={"tx-feature tx-car"} id={"first-check"} tabIndex={-1} aria-labelledby={"car-title"}>
    <div className={"in-width tx-split"}>
    <figure className={"jr-film jr-consult"} data-cinema={"consult"} data-cuts={"[\"본점 대기실\",\"접수대\",\"치료실 복도\",\"치료 공간\"]"} data-span={"12"}>
    <div className={"jr-screen"}>
    <div className={"jr-media"} style={{aspectRatio:"924/616"}}><img loading={"lazy"} width={"924"} height={"616"} src={"/clinic-film/log-consult.webp"} alt={"접수대부터 치료실까지 본점의 실제 공간"} />
    <video aria-label={"접수대부터 치료실까지 본점의 실제 공간 · 무음"} controls playsInline muted preload={"none"} width={"924"} height={"616"} data-film-poster={"/clinic-film/log-consult.webp"} data-film-src={"/clinic-film/log-consult.mp4"}></video></div>
    <div className={"jr-playbar"} hidden>
    <button type={"button"} className={"jr-toggle"} aria-label={"접수대부터 치료실까지 본점의 실제 공간 영상 재생"} data-name={"접수대부터 치료실까지 본점의 실제 공간"} data-paused={"true"}><i aria-hidden={"true"}></i><span>재생</span></button><span className={"jr-cut"} aria-hidden={"true"}>본점 대기실</span><span className={"jr-clock"} aria-hidden={"true"}></span><span className={"jr-line"} aria-hidden={"true"}><i></i></span></div></div><figcaption><span>본점 접수대부터 치료실까지</span>
    <a className={"jr-destination"} href={"https://blog.naver.com/talktalkhani/224447939232"} aria-label={"자동차보험 접수 안내 (새 탭)"} rel={"noopener noreferrer"} target={"_blank"}>자동차보험 접수 안내 <span aria-hidden={"true"}>↗</span></a></figcaption></figure>
    <div className={"tx-copy c31-car"}>
    <p className={"tx-kicker"}>교통사고 후 다시 진료받을 때</p>
    <h2 id={"car-title"}>목은 좀 나아졌는데,<br />이젠 허리가 더 아프세요?</h2><p>의자에서 일어설 때 아픈지, 오래 앉아 있을 때 아픈지부터 여쭙습니다. 허리와 골반을 움직여 보면서 통증이 생기는 지점을 찾아봅니다. <strong>그날 가장 불편한 곳에 맞춰 치료 부위와 방법을 바꿉니다.</strong></p><h3>지난번에 아팠던 곳도 다시 봅니다.</h3><p>운전할 때 옆을 보기가 한결 편해졌는지, 돌아누울 때 아직도 아파서 잠을 깨는지 여쭙습니다. 목은 덜 아파도 밤마다 통증에 잠을 깬다면, 그 불편이 남은 이유를 다시 살핍니다.</p>
    <p className={"c31-promise"}>하루라도 빨리 편하게 주무시고 일상으로 돌아가실 수 있도록, 매번 달라지는 통증을 끝까지 살피며 치료하겠습니다.</p>
    <div className={"jr-follow"}><h3>자동차보험으로 처음 오실 때</h3><p>보험사에 사고를 접수하셨다면 접수번호를 알려주세요. 어느 방향에서 부딪혔는지, 언제부터 어디가 아팠는지도 함께 여쭙습니다.</p>
    <a className={"jr-textlink"} href={"/ai-content/경기광주-교통사고-치료-접수부터-치료-간격까지"}>사고 후 검사와 치료 간격 알아보기 <span aria-hidden={"true"}>→</span></a></div></div></div></section>);
}

export function Accident() {
  return (
    <section className={"v40-car"} id={"visit-section-1"} tabIndex={-1} aria-labelledby={"car40-title"}>
    <div className={"in-width v40-grid"}>
    <div className={"v40-intro"}>
    <p className={"v40-kicker"}>교통사고 후 편타성 손상</p>
    <h2 id={"car40-title"}>사고 땐 괜찮았는데,<br />왜 다음 날 더 아플까요?</h2><p>충돌할 때 몸은 안전벨트가 잡아줘도 머리는 앞뒤로 크게 흔들릴 수 있습니다. 이때 목의 근육이나 인대 등이 다치는 것을 <strong>편타성 손상</strong>이라고 합니다. 목과 어깨가 뻣뻣하고 아픈 증상은 몇 시간 뒤나 하루 이틀 지나서 나타나기도 합니다.</p></div>
    <div className={"v40-main"}>
    <figure className={"jr-film v40 v40-accident"} data-v40={"accident"} data-cinema={"accident"} data-title={"교통사고 뒤 목과 허리의 변화"} data-span={"28"} aria-labelledby={"whiplash40-title"}>
    <div className={"v40-image"}><img src={"/clinic-film/whiplash40.webp"} loading={"lazy"} width={"1080"} height={"810"} alt={"다음 날 목과 어깨를 감싸고 통증을 느끼는 운전자 설명 삽화"} />
    <video aria-label={"교통사고 뒤 목과 허리의 변화 · 무음, 한글 자막"} aria-describedby={"whiplash40-text"} width={"1080"} height={"810"} muted playsInline preload={"none"} data-film-poster={"/clinic-film/whiplash40.webp"} data-film-src={"/clinic-film/whiplash49.mp4"}></video></div>
    <div className={"v40-bar"} hidden>
    <button className={"v40-toggle"} type={"button"} aria-label={"교통사고 뒤 목과 허리의 변화 영상 재생"} data-paused={"true"}><i aria-hidden={"true"}></i><span>재생</span></button>
    <div className={"v40-rail"}><input type={"range"} className={"v40-range"} min={"0"} max={"28"} step={"0.1"} defaultValue={"0"} aria-label={"교통사고 뒤 목과 허리의 변화 영상 위치"} /></div><span className={"v40-time"} aria-hidden={"true"}>0:00 / 0:28</span></div>
    <p className={"v40-error"} hidden role={"status"}>영상을 재생할 수 없습니다. 아래 ‘글로 보기’를 열어 주세요.</p><figcaption><details><summary><span id={"whiplash40-title"}>편타성 손상 · 설명 삽화</span><b>글로 보기</b></summary>
    <div className={"v40-script"} id={"whiplash40-text"}><p>브레이크를 급히 밟자 운전자의 몸이 앞으로 쏠립니다. 앞차에 부딪히는 순간 안전벨트가 상체를 잡아주지만, 머리는 더 앞으로 나가고 목이 굽습니다. 몸이 뒤로 튕기면서 등이 좌석에 닿고 뒤이어 머리가 뒤로 젖혀집니다. 느린 화면으로 같은 장면을 한 번 더 보여드립니다. 이때 목의 근육이나 인대 등이 다칠 수 있습니다.</p><p>다음 날에는 고개를 돌리기 힘들고 목과 어깨가 아픕니다. 며칠 뒤 일어설 때 허리도 뻐근합니다. 사고 후 증상이 달라지는 한 가지 예입니다.</p><p>그림의 승모근·흉쇄유돌근과 장요근·요방형근은 진찰할 때 살피는 근육의 예입니다. 아픈 동작과 근육의 긴장을 확인하고 침이나 추나 등을 선택합니다. 다음 진료 때는 움직임이 얼마나 편해졌는지 다시 확인합니다.</p></div></details></figcaption></figure></div>
    <div className={"v40-questions"}><h3>고개를 돌릴 때 어디가 당기세요?</h3><p>왼쪽을 볼 때와 오른쪽을 볼 때 어느 쪽이 더 불편한지 여쭙고, <strong>승모근과 흉쇄유돌근</strong> 등 목과 어깨 근육이 얼마나 긴장했는지 살핍니다.</p><h3>의자에서 일어설 때 허리도 아프세요?</h3><p>사고 뒤 허리까지 아프다면 어느 동작에서 통증이 생기는지 확인하고, <strong>장요근과 요방형근</strong> 등 허리와 골반 주변 근육도 살핍니다.</p>
    <p className={"v40-note"}>진찰 결과에 따라 침이나 추나 등을 선택합니다. 다음 진료 때는 <strong>처음 아팠던 동작이 얼마나 편해졌는지</strong> 확인하고 치료 부위와 방법을 조정합니다.</p></div>
    <aside className={"v40-ask"} aria-label={"교통사고 후 함께 확인할 증상"}><h3>이런 변화도 말씀해 주세요</h3><p>목·허리의 뻣뻣함, 두통이나 어깨 결림, 등 통증, 몸살 같은 피로감, 어지럼, 자다가 통증에 깨는 일도 함께 살핍니다.</p>
    <p className={"v40-urgent"}><strong>바로 진료가 필요한 경우</strong> 사고 뒤 팔다리가 저리거나 힘이 빠질 때, 걷기 어려울 때는 지체하지 말고 응급 진료를 받으세요.</p></aside></div></section>);
}

export function Manual() {
  return (
    <section className={"tx-feature tx-hammer"} id={"hammer"} tabIndex={-1} aria-labelledby={"hammer-title"}>
    <div className={"in-width tx-split"}>
    <div className={"c31-visual"}>
    <figure className={"jr-film v40 v40-manual"} data-v40={"manual"} data-cinema={"manual"} data-title={"추나에서 자기장치료까지"} data-span={"12"} aria-labelledby={"therapy40-title"}>
    <div className={"v40-image"}><img src={"/clinic-film/therapy40.webp"} loading={"lazy"} width={"1080"} height={"810"} alt={"본점 치료대 옆의 자기장치료기와 원형 치료 헤드"} />
    <video aria-label={"추나에서 자기장치료까지 · 무음, 한글 자막"} aria-describedby={"therapy40-text"} width={"1080"} height={"810"} muted playsInline preload={"none"} data-film-poster={"/clinic-film/therapy40.webp"} data-film-src={"/clinic-film/therapy40.mp4"}></video></div>
    <div className={"v40-bar"} hidden>
    <button className={"v40-toggle"} type={"button"} aria-label={"추나에서 자기장치료까지 영상 재생"} data-paused={"true"}><i aria-hidden={"true"}></i><span>재생</span></button>
    <div className={"v40-rail"}><input type={"range"} className={"v40-range"} min={"0"} max={"12"} step={"0.1"} defaultValue={"0"} aria-label={"추나에서 자기장치료까지 영상 위치"} /></div><span className={"v40-time"} aria-hidden={"true"}>0:00 / 0:12</span></div>
    <p className={"v40-error"} hidden role={"status"}>영상을 재생할 수 없습니다. 아래 ‘글로 보기’를 열어 주세요.</p><figcaption><details><summary><span id={"therapy40-title"}>추나·자기장치료 · 본점 사진</span><b>글로 보기</b></summary>
    <div className={"v40-script"} id={"therapy40-text"}><p>본점 추나·교정실에서 먼저 척추와 골반의 움직임을 살핍니다. 파란 도구는 등과 허리를 교정할 때 사용하며, 목을 교정할 때와는 방법이 다릅니다.</p><p>추나 후에는 필요에 따라 자기장치료를 병행합니다. 마지막 사진은 치료대 옆에 있는 본점 자기장치료기입니다.</p></div></details>
    <a className={"jr-destination"} href={"https://blog.naver.com/talktalkhani/224449265591"} aria-label={"목 통증과 추나 · 원장 글 (새 탭)"} rel={"noopener noreferrer"} target={"_blank"}>목 통증과 추나 · 원장 글 <span aria-hidden={"true"}>↗</span></a></figcaption></figure>
    <div className={"c31-tool"}><details><summary>추나 강도와 교정 도구</summary><p>사진 속 파란 망치는 등과 허리 쪽 척추를 교정할 때 쓰는 도구입니다. 목을 교정할 때와는 방법이 다릅니다.</p><p>추나는 세게 받을수록 좋은 게 아닙니다. 척추와 골반 상태에 맞춰 강도를 조절합니다. 아프면 참지 말고 말씀해 주세요. 강도를 낮춰 여러 번에 나눠 하는 편이 나을 때도 있습니다.</p></details></div></div>
    <div className={"tx-copy c31-pain"}>
    <p className={"tx-kicker"}>목·허리 통증과 추나</p>
    <h2 id={"hammer-title"}>추나를 받으면 뭐가 좋아지나요?</h2><p>목이나 허리의 <strong>통증을 줄이고 뻣뻣한 관절을 좀 더 편하게 움직이는 데</strong> 도움이 될 수 있습니다.</p><h3>어디가 아플 때 추나를 받나요?</h3><p>옆 차선을 보려고 고개를 돌릴 때 목과 어깨가 당기거나, 오래 앉았다 일어날 때 허리와 골반이 아픈 경우입니다. 관절의 움직임과 근육의 긴장을 살펴 추나가 맞는지 판단합니다. 추나를 받은 뒤에는 필요에 따라 <strong>자기장치료</strong>를 병행합니다.</p>
    <h3 id={"chuna-cost"} tabIndex={-1}>추나 한 번 받으면 얼마인가요?</h3><p>2026년 일반 건강보험을 적용한 <strong>추나 항목만의 계산 예시</strong>입니다.</p><dl className={"c31-fees"}><div><dt>단순추나 <span>50%</span></dt><dd>약 1만 3천 원</dd></div><div><dt>복잡추나 <span>50% / 80%</span></dt><dd>약 2만 2천 원 / 3만 6천 원</dd></div></dl>
    <p className={"c31-note"}>진단에 따라 본인부담률이 달라집니다. <strong>진찰료와 침 치료비 등은 별도</strong>이며, 급여 대상 질환은 다른 의료기관에서 받은 횟수까지 합해 연 20회까지 건강보험이 적용됩니다.</p>
    <a className={"tx-read"} href={"tel:031-767-0075"}>추나 비용 문의 031-767-0075</a>
    <a className={"tx-read"} href={"#visit-section-5"}>추나·교정실 둘러보기 <span aria-hidden={"true"}>↓</span></a></div></div></section>);
}

export function Cases() {
  return (
    <section className={"jr-block jr-cases"} id={"prescriptions"} tabIndex={-1} aria-labelledby={"jr-case-title"}>
    <div className={"in-width jr-spread"}>
    <div className={"jr-lead"}>
    <p className={"jr-kicker"}>본점 한약 처방 사례 4편</p>
    <h2 id={"jr-case-title"}>똑같이 땀이 많아도<br />처방은 왜 달랐을까요?</h2><p>더운 곳에서 일하고 나면 어지러웠던 분과 밤에 땀이 많고 잠이 얕았던 분. 두 분의 처방에서 무엇을 다르게 봤을까요?</p>
    <figure className={"jr-film v40 v40-medicine"} data-v40={"medicine"} data-cinema={"medicine"} data-title={"낮과 밤에 땀이 나는 두 분의 한약 처방"} data-span={"20"} aria-labelledby={"herbal40-title"}>
    <div className={"v40-image"}><img src={"/clinic-film/herbal40.webp"} loading={"lazy"} width={"1080"} height={"810"} alt={"낮에 야외에서 땀을 닦는 분과 밤에 땀을 흘리는 분을 나란히 그린 설명 삽화"} />
    <video aria-label={"낮과 밤에 땀이 나는 두 분의 한약 처방 · 무음, 한글 자막"} aria-describedby={"herbal40-text"} width={"1080"} height={"810"} muted playsInline preload={"none"} data-film-poster={"/clinic-film/herbal40.webp"} data-film-src={"/clinic-film/herbal40.mp4"}></video></div>
    <div className={"v40-bar"} hidden>
    <button className={"v40-toggle"} type={"button"} aria-label={"낮과 밤에 땀이 나는 두 분의 한약 처방 영상 재생"} data-paused={"true"}><i aria-hidden={"true"}></i><span>재생</span></button>
    <div className={"v40-rail"}><input type={"range"} className={"v40-range"} min={"0"} max={"20"} step={"0.1"} defaultValue={"0"} aria-label={"낮과 밤에 땀이 나는 두 분의 한약 처방 영상 위치"} /></div><span className={"v40-time"} aria-hidden={"true"}>0:00 / 0:20</span></div>
    <p className={"v40-error"} hidden role={"status"}>영상을 재생할 수 없습니다. 아래 ‘글로 보기’를 열어 주세요.</p><figcaption><details><summary><span id={"herbal40-title"}>한약 처방 두 사례 · 설명 삽화</span><b>글로 보기</b></summary>
    <div className={"v40-script"} id={"herbal40-text"}><p>더운 곳에서 일한 뒤 어지러운 분은 오후에 기운이 떨어지고 식사량이 줄었습니다. 명치도 답답해 기력과 소화 상태를 함께 고려했습니다.</p><p>밤에 땀이 많았던 분은 잠이 얕고 입이 말랐습니다. 속도 더부룩해 열감과 답답함을 줄이는 데 무게를 두었습니다.</p><p>두 분의 생활 속 불편과 맥·혀·배를 살펴 처방 방향을 정했습니다. 마지막은 한약 설명서의 구성 예시와 본점의 포장 사진입니다.</p></div></details></figcaption></figure>
    <a href={"#monthly"} className={"jr-textlink"}>월별 조제 영상 보기 <span aria-hidden={"true"}>↑</span></a></div>
    <div className={"jr-list"}>
    <a className={"jr-entry"} href={"/ai-content/야외에서-땀을-많이-흘리고-어지러울-때-50대-남성-한약-사례"}><span className={"jr-tag"}>낮의 땀</span><span className={"jr-words"}><strong>야외에서 일한 뒤 어지럽고 명치가 답답할 때</strong><span>땀을 흘린 뒤 기운이 얼마나 떨어지는지, 식사량은 어떻게 달라졌는지 살폈습니다.</span></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a>
    <a className={"jr-entry"} href={"/ai-content/밤에-땀이-많이-나고-잠이-얕을-때-입마름이-겹친-한약-처방-사례"}><span className={"jr-tag"}>밤의 땀</span><span className={"jr-words"}><strong>자다가 자주 깨고 입이 마를 때</strong><span>맥과 혀, 배를 살피고 열감과 속이 막힌 느낌을 덜어 주는 데 더 무게를 뒀습니다.</span></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a>
    <a className={"jr-entry"} href={"/ai-content/넘어진-뒤-허리엉치-통증과-복부팽만이-함께-있었던-한약-사례"}><span className={"jr-tag"}>허리 통증</span><span className={"jr-words"}><strong>넘어진 뒤 허리와 엉치가 아프고 배도 빵빵할 때</strong><span>통증과 함께 나타난 복부 팽만에 왜 더 비중을 두었는지 설명합니다.</span></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a>
    <a className={"jr-entry"} href={"/ai-content/라면-먹고-피부가-뒤집어질-때-성장기-이마-여드름-한약-사례"}><span className={"jr-tag"}>여드름</span><span className={"jr-words"}><strong>라면을 먹고 나면 이마에 여드름이 올라올 때</strong><span>성장기 얼굴의 열감과 함께 배변 상태를 확인한 이유입니다.</span></span><span aria-hidden={"true"} className={"jr-arrow"}>→</span></a></div></div></section>);
}

export function Reel() {
  return (
    <figure className={"c31-reel"} aria-label={"선택해서 보는 본점 피부 진료 영상"}>
    <div className={"c31-bank"}>
    <button className={"c31-film c31-main"} type={"button"} data-clip={"studio"} data-title={"피부 진료실"} aria-label={"피부 진료실 무음 영상 재생"} aria-describedby={"c31-studio-desc"}><span className={"c31-frame"}><img alt={"두 각도에서 본 피부 진료실과 레이저 장비, 본점 출입구 실사진"} src={"/clinic-film/studio.webp"} width={"1080"} height={"720"} fetchPriority={"high"} />
    <video muted playsInline preload={"none"} tabIndex={-1} aria-hidden={"true"} width={"1080"} height={"720"} data-film-poster={"/clinic-film/studio.webp"} data-film-src={"/clinic-film/studio.mp4"}></video><span className={"c31-meter"} aria-hidden={"true"}></span></span><span className={"c31-bar"}><span className={"c31-action"}><i aria-hidden={"true"}></i><span className={"c31-state"}>재생</span></span><span className={"c31-name"}>피부 진료실</span><span className={"c31-time"} aria-hidden={"true"}>0:10</span></span><span className={"c31-sr"} id={"c31-studio-desc"}>두 각도에서 본 피부 진료실과 레이저 장비, 본점 출입구 실사진</span></button>
    <button className={"c31-film"} type={"button"} data-clip={"marks"} data-title={"잡티 구분"} aria-label={"잡티 구분 무음 영상 재생"} aria-describedby={"c31-marks-desc"}><span className={"c31-frame"}><img alt={"모양이 다른 두 가지 잡티의 설명 그림. 또렷한 반점과 넓게 번진 얼룩을 구별합니다. 치료 전후가 아닙니다."} src={"/clinic-film/marks-mini.webp"} data-mini={"/clinic-film/marks-mini.webp"} data-preview={"/clinic-film/marks.webp"} width={"1080"} height={"720"} fetchPriority={"high"} />
    <video muted playsInline preload={"none"} tabIndex={-1} aria-hidden={"true"} width={"1080"} height={"720"} data-film-poster={"/clinic-film/marks.webp"} data-film-src={"/clinic-film/marks.mp4"}></video><span className={"c31-meter"} aria-hidden={"true"}></span></span><span className={"c31-bar"}><span className={"c31-action"}><i aria-hidden={"true"}></i><span className={"c31-state"}>재생</span></span><span className={"c31-name"}>잡티 구분</span><span className={"c31-time"} aria-hidden={"true"}>0:10</span></span><span className={"c31-sr"} id={"c31-marks-desc"}>모양이 다른 두 가지 잡티의 설명 그림. 또렷한 반점과 넓게 번진 얼룩을 구별합니다. 치료 전후가 아닙니다.</span></button>
    <button className={"c31-film"} type={"button"} data-clip={"team"} data-title={"두 원장"} aria-label={"두 원장 무음 영상 재생"} aria-describedby={"c31-team-desc"}><span className={"c31-frame"}><img alt={"피부를 진료하는 이기홍 원장과 정규진 원장의 사진, 저서와 교육 이력"} src={"/clinic-film/team.webp"} width={"1080"} height={"720"} fetchPriority={"high"} />
    <video muted playsInline preload={"none"} tabIndex={-1} aria-hidden={"true"} width={"1080"} height={"720"} data-film-poster={"/clinic-film/team.webp"} data-film-src={"/clinic-film/team.mp4"}></video><span className={"c31-meter"} aria-hidden={"true"}></span></span><span className={"c31-bar"}><span className={"c31-action"}><i aria-hidden={"true"}></i><span className={"c31-state"}>재생</span></span><span className={"c31-name"}>두 원장</span><span className={"c31-time"} aria-hidden={"true"}>0:11</span></span><span className={"c31-sr"} id={"c31-team-desc"}>피부를 진료하는 이기홍 원장과 정규진 원장의 사진, 저서와 교육 이력</span></button></div><figcaption>본점 실사진 · 위 잡티 영상은 설명 그림입니다.</figcaption></figure>);
}

export function Author() {
  return (
    <section className={"jr-block jr-author-story"} aria-labelledby={"jr-author-title"} id={"book-story"} tabIndex={-1}>
    <div className={"in-width jr-spread"}>
    <div className={"jr-lead"}>
    <p className={"jr-kicker"}>이기홍 원장의 스킨부스터 이야기</p>
    <h2 id={"jr-author-title"}>함께 공부하던 자료가<br />한 권의 책이 됐습니다.</h2><p>스킨부스터 성분과 쓰임을 정리한 자료로 동료 한의사들과 공부했습니다. 그 자료를 다듬어 쓴 책이 『피부미용진료를 위한 EBS』입니다.</p><p>2026년 K-MEX 보수교육에서는 스킨부스터를 고르는 기준과 유효성분을 전달하는 방법을 강의했습니다.</p>
    <div className={"c31-books"}><img src={"/clinic-film/cover31.webp"} loading={"lazy"} alt={"피부미용진료를 위한 EBS 실물 앞표지"} width={"106"} height={"140"} /><div><strong>온라인 서점에서 구매하기</strong><div>
    <a href={"https://product.kyobobook.co.kr/detail/S000218980149"} rel={"noopener noreferrer"} aria-label={"피부미용진료를 위한 EBS 교보문고에서 보기 (새 탭)"} target={"_blank"}>교보문고 <span aria-hidden={"true"}>↗</span></a>
    <a href={"https://www.yes24.com/product/goods/173011394"} rel={"noopener noreferrer"} aria-label={"피부미용진료를 위한 EBS 예스24에서 보기 (새 탭)"} target={"_blank"}>예스24 <span aria-hidden={"true"}>↗</span></a></div><small>오프라인 매장은 방문 전 재고를 확인해 주세요.</small></div></div></div>
    <figure className={"c31-bookstage"}>
    <button className={"c31-film c31-main"} type={"button"} data-clip={"author31"} data-title={"책이 나오기까지"} aria-label={"책이 나오기까지 무음 영상 재생"} aria-describedby={"c31-author31-desc"}><span className={"c31-frame"}><img alt={"이기홍 원장이 동료들과 공부한 자료를 교정하고 책을 출간하는 과정은 블로그 삽화입니다. 끝에는 실제 종이책 사진과 온라인 구매처가 나옵니다."} src={"/clinic-film/log-author.webp"} data-fallback={"/clinic-film/book-final.webp"} width={"936"} height={"624"} loading={"lazy"} />
    <video muted playsInline preload={"none"} tabIndex={-1} aria-hidden={"true"} width={"936"} height={"624"} data-film-poster={"/clinic-film/log-author.webp"} data-film-src={"/clinic-film/author31.mp4"}></video><span className={"c31-meter"} aria-hidden={"true"}></span></span><span className={"c31-bar"}><span className={"c31-action"}><i aria-hidden={"true"}></i><span className={"c31-state"}>재생</span></span><span className={"c31-name"}>책이 나오기까지</span><span className={"c31-time"} aria-hidden={"true"}>0:14</span></span><span className={"c31-sr"} id={"c31-author31-desc"}>이기홍 원장이 동료들과 공부한 자료를 교정하고 책을 출간하는 과정은 블로그 삽화입니다. 끝에는 실제 종이책 사진과 온라인 구매처가 나옵니다.</span></button><figcaption><span>본점 블로그 삽화 · 실물 책 사진</span>
    <a className={"jr-textlink"} href={"https://blog.naver.com/talktalkhani/224509812443"} aria-label={"이기홍 원장의 저서 소개 글 읽기 (새 탭)"} rel={"noopener noreferrer"} target={"_blank"}>원장 글 읽기 <span aria-hidden={"true"}>↗</span></a></figcaption></figure></div></section>);
}
