import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Static files
app.use('/static/*', serveStatic({ root: './' }))

// Main landing page
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>228개 동네두뇌, 대한민국을 다시 잇다 | 2026 지방선거 AI 공약 제안 백서</title>
  <meta name="description" content="AI에 의한 치유와 회복. 228개 동네두뇌, 대한민국을 다시 잇다. 2026 지방선거 AI 공약 제안 백서 - 한국인공지능협회">
  <meta property="og:title" content="228개 동네두뇌, 대한민국을 다시 잇다">
  <meta property="og:description" content="AI에 의한 치유와 회복. 2026 지방선거 AI 공약 제안 백서">
  <meta property="og:type" content="website">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link href="/static/fa/css/all.min.css?v=640" rel="stylesheet">
  <link rel="stylesheet" href="/static/style.css">
</head>
<body>

<!-- ===== NAVIGATION ===== -->
<nav class="navbar" id="navbar">
  <div class="nav-inner">
    <div class="nav-logo">
      <img src="/static/images/koraia-logo-color.png" alt="한국인공지능협회" class="nav-logo-img">
    </div>
    <ul class="nav-links">
      <li><a href="#crisis">세 가지 위기</a></li>
      <li><a href="#vision">치유와 회복</a></li>
      <li><a href="#neighborhood-brain">동네두뇌</a></li>
      <li><a href="#modules">서비스 모듈</a></li>
      <li><a href="#custom">맞춤 설계</a></li>
    </ul>
    <div class="nav-cta">
      <button class="btn-download-sm" onclick="openDownloadModal()">백서 다운로드</button>
      <a href="/brief-request" class="btn-brief-sm">브리프 요청</a>
    </div>
    <button class="hamburger" id="hamburger" onclick="toggleMenu()">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="mobile-menu" id="mobileMenu">
    <a href="#crisis" onclick="toggleMenu()">세 가지 위기</a>
    <a href="#vision" onclick="toggleMenu()">치유와 회복</a>
    <a href="#neighborhood-brain" onclick="toggleMenu()">동네두뇌</a>
    <a href="#modules" onclick="toggleMenu()">서비스 모듈</a>
    <a href="#custom" onclick="toggleMenu()">맞춤 설계</a>
    <button class="btn-download-mobile" onclick="openDownloadModal(); toggleMenu()">📄 백서 다운로드</button>
    <a href="/brief-request" class="btn-brief-mobile">우리 동네 브리프 요청</a>
  </div>
</nav>

<!-- ===== SECTION 1: HERO ===== -->
<section class="hero" id="hero">
  <div class="hero-bg">
    <img src="/static/images/hero-bg.jpg" alt="AI 네트워크 지도" class="hero-bg-img">
    <div class="hero-overlay"></div>
  </div>
  <div class="hero-content">
    <div class="hero-badge animate-fade-up">
      <span class="badge-dot"></span>
      2026 지방선거 AI 공약 제안 백서
    </div>
    <h1 class="hero-title animate-fade-up delay-1">
      AI에 의한<br><span class="text-gradient">치유와 회복</span>
    </h1>
    <p class="hero-subtitle animate-fade-up delay-2">
      228개 동네두뇌, 대한민국을 다시 잇다
    </p>
    <p class="hero-desc animate-fade-up delay-3">
      초고령사회, 지역소멸, 노후 인프라 위기를 극복할<br>
      지방정부 맞춤형 AI 공약 설계도를 지금 확인하세요.
    </p>
    <div class="hero-buttons animate-fade-up delay-4">
      <button class="btn-primary" onclick="openDownloadModal()">
        <i class="fas fa-file-pdf"></i>
        백서 다운로드 (PDF)
      </button>
      <a href="/brief-request" class="btn-secondary" onclick="trackEvent('cta_click_hero','brief_request')">
        <i class="fas fa-map-marked-alt"></i>
        우리 동네 맞춤 브리프 요청
      </a>
    </div>
    <div class="hero-stats animate-fade-up delay-5">
      <div class="stat-item">
        <span class="stat-num">228</span>
        <span class="stat-label">기초지자체</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-num">10</span>
        <span class="stat-label">서비스 모듈</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-num">1,000+</span>
        <span class="stat-label">참여 회원사</span>
      </div>
    </div>
  </div>
  <div class="scroll-indicator">
    <span>스크롤</span>
    <div class="scroll-arrow">
      <i class="fas fa-chevron-down"></i>
    </div>
  </div>
</section>

<!-- ===== SECTION 2: THREE CRISES ===== -->
<section class="crisis" id="crisis">
  <div class="container">
    <div class="section-header">
      <div class="section-tag">왜 지금, 왜 동네인가</div>
      <h2 class="section-title">대한민국이 마주한 <span class="text-accent">세 가지 위기</span></h2>
      <p class="section-desc">이 악순환을 끊는 열쇠, 인공지능</p>
    </div>
    <div class="crisis-grid">
      <div class="crisis-card" data-animate>
        <div class="crisis-icon-wrap crisis-people">
          <i class="fas fa-user-clock"></i>
        </div>
        <h3 class="crisis-title">사람이 늙어간다</h3>
        <div class="crisis-stats">
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="1084">0</span><span class="cstat-unit">만</span></div>
            <p class="cstat-label">65세 이상 인구</p>
          </div>
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="100">0</span><span class="cstat-unit">만</span></div>
            <p class="cstat-label">2026년 치매 환자</p>
          </div>
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="107">0</span><span class="cstat-unit">명/일</span></div>
            <p class="cstat-label">고독사 하루 평균</p>
          </div>
        </div>
        <p class="crisis-desc">초고령사회 진입, 2025년 12월 65세 이상 인구 전체의 <strong>21.2%</strong> 돌파</p>
      </div>

      <div class="crisis-card" data-animate>
        <div class="crisis-icon-wrap crisis-space">
          <i class="fas fa-city"></i>
        </div>
        <h3 class="crisis-title">공간이 비어간다</h3>
        <div class="crisis-stats">
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="138">0</span><span class="cstat-unit">곳</span></div>
            <p class="cstat-label">소멸위험 지역</p>
          </div>
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="500">0</span><span class="cstat-unit">+개</span></div>
            <p class="cstat-label">노후 산업단지</p>
          </div>
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="376">0</span><span class="cstat-unit">개</span></div>
            <p class="cstat-label">전국 폐교</p>
          </div>
        </div>
        <p class="crisis-desc">전국 228개 기초지자체 중 <strong>138곳</strong>이 소멸위험, 빈 공장·빈 학교가 급증</p>
      </div>

      <div class="crisis-card" data-animate>
        <div class="crisis-icon-wrap crisis-infra">
          <i class="fas fa-hard-hat"></i>
        </div>
        <h3 class="crisis-title">인프라가 낡아간다</h3>
        <div class="crisis-stats">
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="6825">0</span><span class="cstat-unit">개</span></div>
            <p class="cstat-label">30년+ 노후 교량</p>
          </div>
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="85000">0</span><span class="cstat-unit">km</span></div>
            <p class="cstat-label">노후 상수관로</p>
          </div>
          <div class="cstat">
            <div class="cstat-value"><span class="cstat-num" data-count="6900">0</span><span class="cstat-unit">억/년</span></div>
            <p class="cstat-label">상수도 누수 손실</p>
          </div>
        </div>
        <p class="crisis-desc">30년 이상 노후 교량 6,825개, 매년 <strong>6,900억 원</strong>의 상수도 누수 피해</p>
      </div>
    </div>

    <div class="crisis-footer">
      <div class="crisis-quote">
        <i class="fas fa-quote-left"></i>
        이 문제들을 풀 열쇠가 인공지능에 있다고 우리는 확신합니다.
        <i class="fas fa-quote-right"></i>
      </div>
    </div>
  </div>
</section>

<!-- ===== SECTION 3: THREE AXIS VISION ===== -->
<section class="vision" id="vision">
  <div class="container">
    <div class="section-header light">
      <div class="section-tag-light">AI에 의한 치유와 회복</div>
      <h2 class="section-title-light">세 가지 축으로 <span class="text-accent-light">대한민국을 회복</span>합니다</h2>
    </div>
    <div class="vision-layout">
      <div class="vision-tabs">
        <button class="vtab active" onclick="switchVisionTab(0)">
          <span class="vtab-num">01</span>
          <span class="vtab-label">사람의 치유</span>
        </button>
        <button class="vtab" onclick="switchVisionTab(1)">
          <span class="vtab-num">02</span>
          <span class="vtab-label">공간의 회복</span>
        </button>
        <button class="vtab" onclick="switchVisionTab(2)">
          <span class="vtab-num">03</span>
          <span class="vtab-label">일상의 회복</span>
        </button>
      </div>
      <div class="vision-panels">
        <div class="vpanel active" id="vpanel-0">
          <div class="vpanel-img">
            <img src="/static/images/vision-care.jpg" alt="어르신 돌봄 AI">
          </div>
          <div class="vpanel-content">
            <div class="vpanel-tag">1축 — 사람의 치유</div>
            <h3 class="vpanel-title">AI가 먼저 손을 내밉니다</h3>
            <ul class="vpanel-list">
              <li><i class="fas fa-check-circle"></i> 치매 조기 발견으로 골든타임 확보</li>
              <li><i class="fas fa-check-circle"></i> 낙상 감지 3분 → 119 자동 신고</li>
              <li><i class="fas fa-check-circle"></i> AI 감정 분석으로 자살 고위험군 50% 조기 발견</li>
              <li><i class="fas fa-check-circle"></i> 세계 수준 교육을 동네 어디서나</li>
            </ul>
            <div class="vpanel-modules">
              <span class="module-tag">A 어르신 돌봄</span>
              <span class="module-tag">D 마음 치유</span>
              <span class="module-tag">E 건강 지킴이</span>
              <span class="module-tag">B 교육</span>
            </div>
          </div>
        </div>
        <div class="vpanel" id="vpanel-1">
          <div class="vpanel-img">
            <img src="/static/images/vision-space.jpg" alt="빈 공간 AI 전환">
          </div>
          <div class="vpanel-content">
            <div class="vpanel-tag">2축 — 공간의 회복</div>
            <h3 class="vpanel-title">버려진 공간을 AI의 심장으로</h3>
            <ul class="vpanel-list">
              <li><i class="fas fa-check-circle"></i> 빈 공장 → 동네두뇌 엣지 데이터센터</li>
              <li><i class="fas fa-check-circle"></i> 폐교 → AI 학습·훈련센터</li>
              <li><i class="fas fa-check-circle"></i> 빈 상가 → AI 창업 허브</li>
              <li><i class="fas fa-check-circle"></i> 태양광 + 축전지로 에너지 자급</li>
            </ul>
            <div class="vpanel-modules">
              <span class="module-tag">H 골목경제</span>
              <span class="module-tag">I 귀농귀촌</span>
              <span class="module-tag">B 교육</span>
            </div>
          </div>
        </div>
        <div class="vpanel" id="vpanel-2">
          <div class="vpanel-img">
            <img src="/static/images/vision-infra.jpg" alt="인프라 AI 점검">
          </div>
          <div class="vpanel-content">
            <div class="vpanel-tag">3축 — 일상의 회복</div>
            <h3 class="vpanel-title">30년 된 다리를 AI가 매일 점검합니다</h3>
            <ul class="vpanel-list">
              <li><i class="fas fa-check-circle"></i> 드론으로 0.1mm 균열도 탐지</li>
              <li><i class="fas fa-check-circle"></i> 산불 AI 탐지 정확도 98% — 6분 더 빠르게</li>
              <li><i class="fas fa-check-circle"></i> 상수도 누수 AI 예측으로 사전 차단</li>
              <li><i class="fas fa-check-circle"></i> 대기·수질 실시간 모니터링</li>
            </ul>
            <div class="vpanel-modules">
              <span class="module-tag">C 인프라 안전</span>
              <span class="module-tag">G 재난 예보</span>
              <span class="module-tag">J 환경 파수꾼</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="vision-arrow">
      <p>이 세 축의 핵심 기반</p>
      <i class="fas fa-arrow-down"></i>
      <span class="vision-arrow-label">동네두뇌</span>
    </div>
  </div>
</section>

<!-- ===== SECTION 4: NEIGHBORHOOD BRAIN ===== -->
<section class="nb" id="neighborhood-brain">
  <div class="container">
    <div class="section-header light">
      <div class="section-tag-light">핵심 인프라</div>
      <h2 class="section-title-light">동네두뇌: <span class="text-accent-light">228개 지역 AI 중심 인프라</span></h2>
      <p class="section-desc-light">개인정보는 동네 밖으로 나가지 않습니다. 에너지도 스스로 만듭니다.</p>
    </div>

    <div class="nb-main">
      <div class="nb-concept-img" data-animate>
        <img src="/static/images/nb-concept.jpg" alt="동네두뇌 개념도">
        <div class="nb-img-badge">
          <i class="fas fa-shield-alt"></i>
          개인정보 로컬 처리
        </div>
      </div>
      <div class="nb-features" data-animate>
        <div class="nb-feature">
          <div class="nb-feat-icon"><i class="fas fa-solar-panel"></i></div>
          <div>
            <strong>에너지 자급</strong>
            <p>태양광 + 축전지로 전력 자급률 40~70% 달성</p>
          </div>
        </div>
        <div class="nb-feature">
          <div class="nb-feat-icon"><i class="fas fa-lock"></i></div>
          <div>
            <strong>개인정보 완전 보호</strong>
            <p>주민 데이터가 동네 안에서만 처리·저장</p>
          </div>
        </div>
        <div class="nb-feature">
          <div class="nb-feat-icon"><i class="fas fa-plug"></i></div>
          <div>
            <strong>10개 모듈 연결</strong>
            <p>필요한 서비스만 선택해 조합 가능한 모듈 구조</p>
          </div>
        </div>
        <div class="nb-feature">
          <div class="nb-feat-icon"><i class="fas fa-network-wired"></i></div>
          <div>
            <strong>전국 228개 네트워크</strong>
            <p>지역별 데이터 공유로 전국 단위 정책 분석</p>
          </div>
        </div>
      </div>
    </div>

    <div class="nb-types-title">부지 3유형</div>
    <div class="nb-types">
      <div class="nb-type-card" data-animate>
        <div class="nb-type-icon"><i class="fas fa-industry"></i></div>
        <div class="nb-type-badge">가형</div>
        <h4>노후 산단 리모델링</h4>
        <p>빈 공장 건물을 엣지 AI 데이터센터로 전환</p>
        <div class="nb-type-count">150~170곳</div>
      </div>
      <div class="nb-type-card" data-animate>
        <div class="nb-type-icon"><i class="fas fa-school"></i></div>
        <div class="nb-type-badge">나형</div>
        <h4>폐교 활용</h4>
        <p>폐교된 학교를 AI 허브로 재탄생</p>
        <div class="nb-type-count">40~50곳</div>
      </div>
      <div class="nb-type-card" data-animate>
        <div class="nb-type-icon"><i class="fas fa-box"></i></div>
        <div class="nb-type-badge">다형</div>
        <h4>컨테이너 신규 설치</h4>
        <p>모듈형 컨테이너로 어디서든 즉시 구축</p>
        <div class="nb-type-count">20~30곳</div>
      </div>
    </div>

    <div class="nb-sizes-title">규모별 투자</div>
    <div class="nb-sizes">

      <div class="nb-size-card s-size" data-animate>
        <div class="size-scale-visual">
          <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="34" width="40" height="26" fill="rgba(148,163,184,0.15)" rx="2"/>
            <rect x="28" y="42" width="5" height="18" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="36" y="42" width="5" height="18" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="44" y="42" width="5" height="18" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="22" y="36" width="36" height="2" fill="rgba(148,163,184,0.3)" rx="1"/>
            <circle cx="40" cy="28" r="4" fill="rgba(100,180,255,0.6)"/>
            <line x1="40" y1="32" x2="40" y2="34" stroke="rgba(100,180,255,0.4)" stroke-width="1.5"/>
          </svg>
        </div>
        <div class="size-tier">S</div>
        <div class="size-label">소도시·농촌형</div>
        <div class="size-pop">인구 3만 이하</div>
        <div class="size-budget">12~35억</div>
        <div class="size-modules">컨테이너형 엣지 노드 · 1~2개 모듈</div>
      </div>

      <div class="nb-size-card m-size" data-animate>
        <div class="size-scale-visual">
          <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="22" width="60" height="38" fill="rgba(148,163,184,0.15)" rx="2"/>
            <rect x="14" y="30" width="6" height="30" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="23" y="30" width="6" height="30" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="32" y="30" width="6" height="30" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="41" y="30" width="6" height="30" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="50" y="30" width="6" height="30" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="59" y="30" width="6" height="30" fill="rgba(100,160,220,0.5)" rx="1"/>
            <rect x="12" y="24" width="56" height="2" fill="rgba(148,163,184,0.3)" rx="1"/>
            <rect x="12" y="28" width="56" height="1" fill="rgba(148,163,184,0.2)" rx="1"/>
            <circle cx="40" cy="14" r="5" fill="rgba(100,180,255,0.6)"/>
            <line x1="40" y1="19" x2="40" y2="22" stroke="rgba(100,180,255,0.4)" stroke-width="1.5"/>
          </svg>
        </div>
        <div class="size-tier">M</div>
        <div class="size-label">중소도시형</div>
        <div class="size-pop">인구 3~15만</div>
        <div class="size-budget">45~120억</div>
        <div class="size-modules">전용 건물형 · 3~6개 모듈</div>
      </div>

      <div class="nb-size-card l-size" data-animate>
        <div class="size-scale-visual">
          <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="8" width="72" height="52" fill="rgba(148,163,184,0.15)" rx="2"/>
            <rect x="7" y="16" width="7" height="44" fill="rgba(100,160,220,0.55)" rx="1"/>
            <rect x="17" y="16" width="7" height="44" fill="rgba(100,160,220,0.55)" rx="1"/>
            <rect x="27" y="16" width="7" height="44" fill="rgba(100,160,220,0.55)" rx="1"/>
            <rect x="37" y="16" width="7" height="44" fill="rgba(100,160,220,0.55)" rx="1"/>
            <rect x="47" y="16" width="7" height="44" fill="rgba(100,160,220,0.55)" rx="1"/>
            <rect x="57" y="16" width="7" height="44" fill="rgba(100,160,220,0.55)" rx="1"/>
            <rect x="67" y="16" width="7" height="44" fill="rgba(100,160,220,0.55)" rx="1"/>
            <rect x="6" y="10" width="68" height="2" fill="rgba(148,163,184,0.35)" rx="1"/>
            <rect x="6" y="14" width="68" height="1" fill="rgba(148,163,184,0.2)" rx="1"/>
            <rect x="6" y="22" width="68" height="1" fill="rgba(148,163,184,0.15)" rx="1"/>
            <rect x="6" y="30" width="68" height="1" fill="rgba(148,163,184,0.15)" rx="1"/>
            <rect x="6" y="38" width="68" height="1" fill="rgba(148,163,184,0.15)" rx="1"/>
            <circle cx="40" cy="3" r="2" fill="rgba(100,180,255,0.7)"/>
            <line x1="40" y1="5" x2="40" y2="8" stroke="rgba(100,180,255,0.4)" stroke-width="1.5"/>
          </svg>
        </div>
        <div class="size-tier">L</div>
        <div class="size-label">대도시형</div>
        <div class="size-pop">인구 15만 이상</div>
        <div class="size-budget">150~400억</div>
        <div class="size-modules">하이퍼스케일형 · 7~10개 모듈</div>
      </div>

    </div>
  </div>
</section>

<!-- ===== SECTION 5: SERVICE MODULES ===== -->
<section class="modules" id="modules">
  <div class="container">
    <div class="section-header light">
      <div class="section-tag-light">10개 서비스 모듈</div>
      <h2 class="section-title-light">필요한 것만 골라 <span class="text-accent-light">우리 동네에 맞게</span></h2>
      <p class="section-desc-light">카드를 클릭하면 상세 내용을 확인할 수 있습니다</p>
    </div>
    <div class="modules-grid">

      <div class="module-card" onclick="toggleModule('mod-a')" data-module="A" id="card-a">
        <div class="module-card-header">
          <div class="module-icon mod-a-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="20" height="20" fill="white"><path d="M201.5 174.8l55.7 55.8c3.1 3.1 3.1 8.2 0 11.3l-11.3 11.3c-3.1 3.1-8.2 3.1-11.3 0l-55.7-55.8-45.3 45.3c-3.1 3.1-8.2 3.1-11.3 0L111 231.4c-3.1-3.1-3.1-8.2 0-11.3l45.3-45.3-55.8-55.7c-3.1-3.1-3.1-8.2 0-11.3l11.3-11.3c3.1-3.1 8.2-3.1 11.3 0l55.8 55.7 45.3-45.3c3.1-3.1 8.2-3.1 11.3 0l11.3 11.3c3.1 3.1 3.1 8.2 0 11.3l-45.3 45.3zM400 240c0 44.2-35.8 80-80 80-25.1 0-47.4-11.6-62.4-29.8l-23.5 23.5C251.5 331.7 272.9 344 296 344c4.1 0 8.2-.3 12.2-1l-12.2 12.2C292 359.3 288 364.5 288 370.8V400c0 44.2-35.8 80-80 80s-80-35.8-80-80V241.9c-29.1-13-48-42.5-48-75.9 0-46.4 37.6-84 84-84s84 37.6 84 84c0 33.4-18.9 62.9-48 75.9V400c0 26.5 21.5 48 48 48s48-21.5 48-48v-29.3c-19.5-10-32-30.3-32-52.7 0-35.3 28.7-64 64-64s64 28.7 64 64zM164 192c17.7 0 32-14.3 32-32s-14.3-32-32-32-32 14.3-32 32 14.3 32 32 32zm236 160c0-17.7-14.3-32-32-32s-32 14.3-32 32 14.3 32 32 32 32-14.3 32-32z"/></svg></div>
          <div class="module-info">
            <div class="module-code">A</div>
            <div class="module-name">어르신 돌봄</div>
          </div>
          <div class="module-badge required">필수</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-a"></i>
        </div>
        <div class="module-detail" id="mod-a">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 치매 100만 명, 고독사 매일 10.7명</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> AI 인지선별·스마트홈·안부전화·돌봄로봇·거동지원</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 조기발견 +40%, 응급대응 15분→5분</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 119억</div>
            <img src="/static/images/mod-elder-care.jpg" alt="어르신 돌봄 AI" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-b')" id="card-b">
        <div class="module-card-header">
          <div class="module-icon mod-b-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="22" height="18" fill="white"><path d="M320 32c-8.1 0-16.1 1.4-23.7 4.1L15.8 137.4C6.3 140.9 0 149.9 0 160s6.3 19.1 15.8 22.6l57.9 20.9C57.3 229.3 48 259.8 48 291.9l0 28.1c0 28.4-10.8 57.7-22.3 80.8c-6.5 13-0.4 28.4 13.8 33.2l48 16c4.4 1.5 9.1 1.7 13.6 0.6L200 423.6l56.9 20.5c6.9 2.5 14.4 2.5 21.3 0L512 354.3V480c0 17.7 14.3 32 32 32s32-14.3 32-32V344c0-12.2-7-23.3-18-28.6L320 224l204.8-60.4c-1 17.7 8.2 36.5 25.3 44.3l48 16c14.2 4.8 29.7-1.4 36.5-14.2c6.8-12.8 3.2-28.5-8.4-37.5L640 160c0-10.1-6.3-19.1-15.8-22.6L343.7 36.1C336.1 33.4 328.1 32 320 32z"/></svg></div>
          <div class="module-info">
            <div class="module-code">B</div>
            <div class="module-name">교육</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-b"></i>
        </div>
        <div class="module-detail" id="mod-b">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 기초학력 미달 지속 증가, 지역 교육격차 심화</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> AI 맞춤 학습 튜터·직업훈련·폐교 학습센터</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 사교육비 절감, 디지털 역량 향상</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 25억</div>
            <img src="/static/images/mod-edu.jpg" alt="AI 교육" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-c')" id="card-c">
        <div class="module-card-header">
          <div class="module-icon mod-c-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="20" height="20" fill="white"><path d="M256 0c-8.8 0-16 7.2-16 16V160H128V96c0-8.8-7.2-16-16-16s-16 7.2-16 16v96c-35.3 0-64 28.7-64 64v32H0v64H16l16 128H480l16-128H512V256H496V192c0-35.3-28.7-64-64-64V96c0-8.8-7.2-16-16-16s-16 7.2-16 16v64H272V16c0-8.8-7.2-16-16-16z"/></svg></div>
          <div class="module-info">
            <div class="module-code">C</div>
            <div class="module-name">인프라 안전</div>
          </div>
          <div class="module-badge required">필수</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-c"></i>
        </div>
        <div class="module-detail" id="mod-c">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 노후교량 6,825개, 누수 연 6,900억 손실</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> 드론 균열탐지·상수도 AI·구조물 IoT·점검로봇</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 사고 –50%, 점검비용 –60%</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 80억</div>
            <img src="/static/images/vision-infra.jpg" alt="드론 인프라 점검" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-d')" id="card-d">
        <div class="module-card-header">
          <div class="module-icon mod-d-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="20" height="20" fill="white"><path d="M184 0c30.9 0 56 25.1 56 56V456c0 30.9-25.1 56-56 56-28.9 0-52.7-21.9-55.7-50.1c-5.2 1.4-10.7 2.1-16.3 2.1c-35.3 0-64-28.7-64-64c0-7.4 1.3-14.6 3.6-21.2C21.4 367.4 0 338.2 0 304c0-33.3 20.4-62 49.9-74.3C45 220.7 42.6 210.7 42.6 200c0-38.3 27.8-70.2 64.4-76.5C107 123.5 107 120 107 116.6C107 94.1 125.1 76 147.6 76c2.2 0 4.3.2 6.4.5C156 35.8 168.7 0 184 0zm144 0c15.3 0 28 35.8 30 76.5c2.1-.3 4.3-.5 6.4-.5C386.9 76 405 94.1 405 116.6c0 3.4 0 6.9 0 6.9C441.6 129.8 469.4 161.7 469.4 200c0 10.7-2.4 20.7-6.9 29.7C492.6 242 513 270.7 513 304c0 34.2-21.4 63.4-51.6 75.5c2.3 6.6 3.6 13.8 3.6 21.2c0 35.3-28.7 64-64 64c-5.6 0-11.1-.7-16.3-2.1C381.7 490.1 357.9 512 329 512c-30.9 0-56-25.1-56-56V56c0-30.9 25.1-56 56-56z"/></svg></div>
          <div class="module-info">
            <div class="module-code">D</div>
            <div class="module-name">마음 치유</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-d"></i>
        </div>
        <div class="module-detail" id="mod-d">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 자살률 OECD 1위, 연 14,872명</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> AI 감정분석·자살예방 경보·치매 인지훈련</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 고위험군 조기발견 +50%</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 23억</div>
            <img src="/static/images/mod-mental-health.jpg" alt="마음 치유 AI" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-e')" id="card-e">
        <div class="module-card-header">
          <div class="module-icon mod-e-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="20" height="20" fill="white"><path d="M228.3 469.1L47.6 288.4c-4.2-4.2-6.6-9.9-6.6-15.8v-19.1c0-26.5 21.5-48 48-48H95.4c-5.1 6.2-7.4 14.2-5.2 22.4l9.9 39.8c2.1 8.5 9.1 14.2 17.8 14.2s15.7-5.8 17.8-14.2l19.8-79.3c2.6-10.4 12-17.5 22.8-17.5s20.2 7.2 22.8 17.5l17.7 70.9c2.1 8.4 9.1 14.3 17.8 14.3h114.3c21.4 0 40.8 11.5 51.6 30.1L256 480l-27.7-10.9zM464 256H416V80c0-26.5-21.5-48-48-48H144c-26.5 0-48 21.5-48 48v66.8l-17.1-68.5C73.1 57.2 48.9 40 22.1 40H16C7.2 40 0 47.2 0 56s7.2 16 16 16h6.1c15.2 0 28.4 10.3 32.2 25l20.5 82 20.5 82L80 288v16c0 8.8 7.2 16 16 16h32v144c0 26.5 21.5 48 48 48h188.7l-23.8-9.4C303.8 494.8 288 476.7 288 456V288H240v-32h7.3c0-11.5 0-23 0-34.6L232.8 168c-1.2-4.7-5.5-8-10.3-8H218.2l-.7-.5-7.5 29.9c-4.4 17.7-20.6 30.1-38.7 30.1s-34.3-12.4-38.7-30.1l-7.3-29.2c-5.2-20.9 10.6-41.2 32.1-41.2h8c9.7 0 18.6 5.1 23.6 13.4l3.8-15.2c4.3-17.4 20.3-29.6 38.2-29.6h62.5c17.9 0 33.9 12.2 38.2 29.6l5.2 20.6c5-8.4 14-13.6 23.8-13.6h8c21.5 0 37.3 20.3 32.1 41.2l-19.7 79-19.7 79c-4.3 17.4-20.4 29.6-38.3 29.6h-4.7c5.3 9.4 8.3 20.2 8.3 31.4V368h32c8.8 0 16-7.2 16-16v-96h48c26.5 0 48-21.5 48-48v-4c0-26.5-21.5-48-48-48z"/></svg></div>
          <div class="module-info">
            <div class="module-code">E</div>
            <div class="module-name">건강 지킴이</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-e"></i>
        </div>
        <div class="module-detail" id="mod-e">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 만성질환 응급실 급증, 복약 관리 부재</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> 웨어러블 만성질환 모니터링·복약관리·검진 AI</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 응급실 –20%, 복약순응 +30%</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 24.5억</div>
            <img src="/static/images/mod-health-care.jpg" alt="건강 모니터링" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-f')" id="card-f">
        <div class="module-card-header">
          <div class="module-icon mod-f-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width="16" height="22" fill="white"><path d="M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 8.2 13.6 8.2 21.5l0 80c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-71.6-28.6-31.2-21.9 74.3c-4.7 16-21.4 25.4-37.5 20.7S73 455.1 77.7 439l35.9-121.9L92.7 296c-3.4-3.7-5.9-8.1-7.3-12.9L72 232l-18 54.1C48.4 303 30.5 312.8 13.6 307.1S-11 283.7-5.3 266.8L12 214.6c7.8-23.6 27.5-41.2 51.9-46.7l32.4-7.4 30.2 38.8zM312 384H296V256H312c13.3 0 24 10.7 24 24V360c0 13.3-10.7 24-24 24z"/></svg></div>
          <div class="module-info">
            <div class="module-code">F</div>
            <div class="module-name">아이 돌봄</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-f"></i>
        </div>
        <div class="module-detail" id="mod-f">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 어린이집 안전사고 지속, 긴급돌봄 대기 3시간</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> 어린이집 AI 안전·긴급돌봄 매칭·발달선별</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 사고 –40%, 대기 3시간→30분</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 16억</div>
            <img src="/static/images/mod-child.jpg" alt="아이 안전 모니터링" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-g')" id="card-g">
        <div class="module-card-header">
          <div class="module-icon mod-g-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="20" height="20" fill="white"><path d="M176 24c0-13.3-10.7-24-24-24s-24 10.7-24 24v8H112C85.5 32 64 53.5 64 80v32c0 26.5 21.5 48 48 48h16v24c0 .3 0 .5 0 .8L26.6 246.8C10.5 260.3 0 280.6 0 303.2V464c0 26.5 21.5 48 48 48h32c26.5 0 48-21.5 48-48V320h96V464c0 26.5 21.5 48 48 48h32c26.5 0 48-21.5 48-48V303.2c0-22.6-10.5-42.9-26.6-56.4L224 184.8c0-.3 0-.5 0-.8V160h16c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48H224V24c0-13.3-10.7-24-24-24s-24 10.7-24 24v8H176V24zM272 96v16H112V96H272zm160 96a16 16 0 1 1 32 0 16 16 0 1 1 -32 0zm-48-32a16 16 0 1 1 32 0 16 16 0 1 1 -32 0zm48 80a16 16 0 1 1 32 0 16 16 0 1 1 -32 0z"/></svg></div>
          <div class="module-info">
            <div class="module-code">G</div>
            <div class="module-name">재난 예보</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-g"></i>
        </div>
        <div class="module-detail" id="mod-g">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 산불·홍수 초동 대응 지연, 기후 재난 증가</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> AI 산불탐지·홍수예측·대피경로 자동생성</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 탐지 정확도 98%, 초기대응 –50%, 인명피해 –30%</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 48억</div>
            <img src="/static/images/mod-fire.jpg" alt="산불 AI 탐지" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-h')" id="card-h">
        <div class="module-card-header">
          <div class="module-icon mod-h-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 616 512" width="22" height="20" fill="white"><path d="M0 24C0 10.7 10.7 0 24 0H616c13.3 0 24 10.7 24 24s-10.7 24-24 24H24C10.7 48 0 37.3 0 24zM0 488c0-13.3 10.7-24 24-24H616c13.3 0 24 10.7 24 24s-10.7 24-24 24H24c-13.3 0-24-10.7-24-24zM80 96H560V416H80V96zM192 288H448V416H192V288zm0-96H448v64H192V192z"/></svg></div>
          <div class="module-info">
            <div class="module-code">H</div>
            <div class="module-name">골목경제</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-h"></i>
        </div>
        <div class="module-detail" id="mod-h">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 중대형 상가 공실률 13.8%, 소상공인 폐업 급증</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> AI 상권분석·수요예측·빈점포 매칭</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 공실 –5%p, 매출 +15%</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 19억</div>
            <img src="/static/images/nb-concept.jpg" alt="AI 상권 분석" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-i')" id="card-i">
        <div class="module-card-header">
          <div class="module-icon mod-i-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="22" height="18" fill="white"><path d="M16 0H304c8.8 0 16 7.2 16 16V256H16C7.2 256 0 248.8 0 240V16C0 7.2 7.2 0 16 0zM0 288H320V480c0 17.7-14.3 32-32 32H64c-17.7 0-32-14.3-32-32V432H16c-8.8 0-16-7.2-16-16V304c0-8.8 7.2-16 16-16zM368 0c-8.8 0-16 7.2-16 16V512h32V288h112l0 224h32V16c0-8.8-7.2-16-16-16H368zM576 288v224h48c8.8 0 16-7.2 16-16V304c0-8.8-7.2-16-16-16H576zM192 384a64 64 0 1 0 0 128 64 64 0 1 0 0-128z"/></svg></div>
          <div class="module-info">
            <div class="module-code">I</div>
            <div class="module-name">귀농귀촌</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-i"></i>
        </div>
        <div class="module-detail" id="mod-i">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 귀농귀촌 정착률 60%, 이탈률 30~40%</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> 농업 AI·귀농 매칭·빈집 플랫폼</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 정착률 →80%, 농업 생산성 +15%</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 26억</div>
            <img src="/static/images/mod-farm.jpg" alt="귀농귀촌 AI" class="md-img">
          </div>
        </div>
      </div>

      <div class="module-card" onclick="toggleModule('mod-j')" id="card-j">
        <div class="module-card-header">
          <div class="module-icon mod-j-color"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="20" height="20" fill="white"><path d="M272 96c-78.6 0-145.1 51.5-167.7 122.5c33.6-17 71.5-26.5 111.7-26.5h88c8.8 0 16 7.2 16 16s-7.2 16-16 16H288 216s0 0 0 0c-80.3 0-145.5 64.3-147.9 144H64c-8.8 0-16 7.2-16 16s7.2 16 16 16h4.2c6 34.4 26.6 64.1 55.1 82.9c-.6 3.6-1.4 7.1-2.5 10.7l-12.9 43c-2.8 9.5 6.9 18.2 16 14.4l168-72c14.1-6 25.3-17.4 31.4-31.6L334.9 288H364.5L376 320h64l-14.5-43.1c22.6-17.4 39.1-42.5 44.8-71.8l0-.1H480c8.8 0 16-7.2 16-16s-7.2-16-16-16H474.2C449.6 95.2 366.1 32 272 32h0c0 0 0 0 0 0l0 64z"/></svg></div>
          <div class="module-info">
            <div class="module-code">J</div>
            <div class="module-name">환경 파수꾼</div>
          </div>
          <div class="module-badge optional">선택</div>
          <i class="fas fa-chevron-down module-arrow" id="arrow-mod-j"></i>
        </div>
        <div class="module-detail" id="mod-j">
          <div class="module-detail-inner">
            <div class="md-stat"><i class="fas fa-exclamation-circle"></i> <strong>현황:</strong> 대기·수질 환경 규제 위반 다수, 폐기물 처리 비효율</div>
            <div class="md-solution"><i class="fas fa-cog"></i> <strong>솔루션:</strong> 대기·수질 IoT·폐기물 스마트관리·탄소계량</div>
            <div class="md-effect"><i class="fas fa-chart-line"></i> <strong>기대효과:</strong> 위반 –40%, 수거비 –20%</div>
            <div class="md-budget"><i class="fas fa-won-sign"></i> <strong>4년 예산(인구 10만 기준):</strong> 20억</div>
            <img src="/static/images/mod-environment.jpg" alt="환경 모니터링 AI" class="md-img">
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- ===== SECTION 6: CUSTOM DESIGN ===== -->
<section class="custom" id="custom">
  <div class="container">
    <div class="section-header">
      <div class="section-tag">맞춤형 설계</div>
      <h2 class="section-title">우리 동네 맞춤형 <span class="text-accent">AI 설계도</span></h2>
      <p class="section-desc">228개 지자체, 저마다 다른 처방 — 6축 분석으로 최적 조합을 도출합니다</p>
    </div>

    <div class="profile-axes">
      <div class="axis-item" data-animate>
        <div class="axis-icon"><i class="fas fa-user-friends"></i></div>
        <div class="axis-label">고령화율</div>
      </div>
      <div class="axis-item" data-animate>
        <div class="axis-icon"><i class="fas fa-map-marked"></i></div>
        <div class="axis-label">소멸위험도</div>
      </div>
      <div class="axis-item" data-animate>
        <div class="axis-icon"><i class="fas fa-industry"></i></div>
        <div class="axis-label">산업기반</div>
      </div>
      <div class="axis-item" data-animate>
        <div class="axis-icon"><i class="fas fa-coins"></i></div>
        <div class="axis-label">재정자립도</div>
      </div>
      <div class="axis-item" data-animate>
        <div class="axis-icon"><i class="fas fa-cloud-rain"></i></div>
        <div class="axis-label">재난취약도</div>
      </div>
      <div class="axis-item" data-animate>
        <div class="axis-icon"><i class="fas fa-baby"></i></div>
        <div class="axis-label">인구구조</div>
      </div>
    </div>

    <div class="custom-arrow">
      <i class="fas fa-arrow-down"></i>
      <span>자동 모듈 조합 산출</span>
    </div>

    <div class="type-cards">
      <div class="type-card" data-animate onclick="trackEvent('type_card_click','용인특례시')">
        <div class="type-header type-a">
          <div class="type-city">용인특례시</div>
          <div class="type-size">L 규모</div>
        </div>
        <div class="type-body">
          <div class="type-quote">"반도체 도시에 AI 두뇌를"</div>
          <div class="type-detail">
            <span><i class="fas fa-puzzle-piece"></i> 6개 모듈</span>
            <span><i class="fas fa-won-sign"></i> 380~550억</span>
          </div>
          <div class="type-modules">
            <span>A</span><span>C</span><span>E</span><span>G</span><span>H</span><span>J</span>
          </div>
          <p class="type-desc">첨단 산업도시의 강점을 활용, 스마트 안전망 + 기업 지원 AI 통합 구축</p>
        </div>
      </div>

      <div class="type-card" data-animate onclick="trackEvent('type_card_click','구미시')">
        <div class="type-header type-b">
          <div class="type-city">구미시</div>
          <div class="type-size">M 규모</div>
        </div>
        <div class="type-body">
          <div class="type-quote">"빈 공장에 AI 엔진을"</div>
          <div class="type-detail">
            <span><i class="fas fa-puzzle-piece"></i> 6개 모듈</span>
            <span><i class="fas fa-won-sign"></i> 180~310억</span>
          </div>
          <div class="type-modules">
            <span>A</span><span>B</span><span>C</span><span>H</span><span>I</span><span>J</span>
          </div>
          <p class="type-desc">노후 산단을 동네두뇌로 전환, 제조업 AI 고도화 + 지역 경제 재생</p>
        </div>
      </div>

      <div class="type-card" data-animate onclick="trackEvent('type_card_click','의성군')">
        <div class="type-header type-c">
          <div class="type-city">의성군</div>
          <div class="type-size">S 규모</div>
        </div>
        <div class="type-body">
          <div class="type-quote">"폐교에 AI 두뇌를"</div>
          <div class="type-detail">
            <span><i class="fas fa-puzzle-piece"></i> 6개 모듈</span>
            <span><i class="fas fa-won-sign"></i> 55~108억</span>
          </div>
          <div class="type-modules">
            <span>A</span><span>C</span><span>D</span><span>G</span><span>I</span><span>J</span>
          </div>
          <p class="type-desc">전국 최고령 군 지역, 돌봄+인프라 안전 집중 투자로 소멸 위기 극복</p>
        </div>
      </div>

      <div class="type-card" data-animate onclick="trackEvent('type_card_click','대구중구')">
        <div class="type-header type-d">
          <div class="type-city">대구 중구</div>
          <div class="type-size">S 규모</div>
        </div>
        <div class="type-body">
          <div class="type-quote">"빈 가게에 사람을"</div>
          <div class="type-detail">
            <span><i class="fas fa-puzzle-piece"></i> 5개 모듈</span>
            <span><i class="fas fa-won-sign"></i> 40~82억</span>
          </div>
          <div class="type-modules">
            <span>A</span><span>D</span><span>F</span><span>H</span><span>J</span>
          </div>
          <p class="type-desc">도심 공동화 해결, 상권 AI 활성화 + 돌봄 강화로 원도심 재생</p>
        </div>
      </div>
    </div>

    <div class="custom-cta-box">
      <div class="custom-cta-text">
        <h3>우리 지역에 맞는 설계도가 필요하신가요?</h3>
        <p>2주 안에 4~8페이지 분량의 맞춤형 AI 공약 설계도를 보내드립니다.</p>
      </div>
      <a href="/brief-request" class="btn-cta-large" onclick="trackEvent('cta_click_custom','brief_request')">
        <i class="fas fa-file-alt"></i>
        우리 동네 맞춤 브리프 요청하기
      </a>
    </div>
  </div>
</section>

<!-- ===== SECTION 7: FINANCING ===== -->
<section class="finance" id="finance">
  <div class="container">
    <div class="section-header light">
      <div class="section-tag-light">재원 조달</div>
      <h2 class="section-title-light">재원 걱정은 없습니다<br><span class="text-accent-light">국비 최대 70% 매칭</span></h2>
    </div>
    <div class="finance-layout">
      <div class="finance-pyramid" data-animate>
        <div class="fp-layer fp-3">
          <div class="fp-label">3층: 민간 투자</div>
          <div class="fp-pct">10~30%</div>
          <div class="fp-detail">IDC 위탁 · 태양광 PPA · SaaS 수익</div>
        </div>
        <div class="fp-layer fp-2">
          <div class="fp-label">2층: 지방비 매칭</div>
          <div class="fp-pct">20~30%</div>
          <div class="fp-detail">지방교부세 · 특별회계</div>
        </div>
        <div class="fp-layer fp-1">
          <div class="fp-label">1층: 중앙 보조금</div>
          <div class="fp-pct">40~60%</div>
          <div class="fp-detail">소멸대응기금 · 노후산단재생 · AI돌봄사업 · 디지털교육</div>
        </div>
      </div>
      <div class="finance-packages" data-animate>
        <h3 class="fp-title">패키지별 4년 예산</h3>
        <div class="fp-pkg">
          <div class="fp-pkg-type">A형 (대도시)</div>
          <div class="fp-pkg-budget">350~650억</div>
          <div class="fp-pkg-bar"><div class="fp-bar" style="width:100%"></div></div>
        </div>
        <div class="fp-pkg">
          <div class="fp-pkg-type">B형 (중소도시)</div>
          <div class="fp-pkg-budget">150~350억</div>
          <div class="fp-pkg-bar"><div class="fp-bar" style="width:60%"></div></div>
        </div>
        <div class="fp-pkg">
          <div class="fp-pkg-type">C형 (농촌)</div>
          <div class="fp-pkg-budget">50~120억</div>
          <div class="fp-pkg-bar"><div class="fp-bar" style="width:28%"></div></div>
        </div>
        <div class="fp-pkg">
          <div class="fp-pkg-type">D형 (취약 도심)</div>
          <div class="fp-pkg-budget">35~85억</div>
          <div class="fp-pkg-bar"><div class="fp-bar" style="width:20%"></div></div>
        </div>
        <p class="fp-note">* 지방비 실부담은 전체의 20~30% 수준</p>
      </div>
    </div>
  </div>
</section>

<!-- ===== SECTION 8: CITIZEN STORY ===== -->
<section class="story" id="story">
  <div class="container">
    <div class="section-header">
      <div class="section-tag">시민 체감 스토리</div>
      <h2 class="section-title">72세 박 할머니의 <span class="text-accent">하루</span></h2>
      <p class="section-desc">동네두뇌가 작동하는 어느 날의 이야기</p>
    </div>
    <div class="story-timeline">
      <div class="st-item" data-animate>
        <div class="st-time">07:00</div>
        <div class="st-dot st-morning"></div>
        <div class="st-card">
          <div class="st-icon"><i class="fas fa-robot"></i></div>
          <div class="st-content">
            <strong>돌봄 로봇의 아침 인사</strong>
            <p>"할머니, 혈압약 드셨어요?" — AI가 먼저 말을 건넵니다</p>
          </div>
        </div>
      </div>
      <div class="st-item" data-animate>
        <div class="st-time">10:00</div>
        <div class="st-dot st-alert"></div>
        <div class="st-card">
          <div class="st-icon"><i class="fas fa-tablet-alt"></i></div>
          <div class="st-content">
            <strong>태블릿 인지훈련 5분</strong>
            <p>AI가 반응속도 0.3초 저하 감지 → 치매안심센터 <span class="st-highlight">자동 알림</span></p>
          </div>
        </div>
      </div>
      <div class="st-item" data-animate>
        <div class="st-time">15:00</div>
        <div class="st-dot st-emergency"></div>
        <div class="st-card st-card-emergency">
          <div class="st-icon"><i class="fas fa-ambulance"></i></div>
          <div class="st-content">
            <strong>화장실 낙상 발생</strong>
            <p>30초 움직임 없음 감지 → 119 자동 신고 → <span class="st-highlight-red">3분 47초</span> 만에 구급대원 도착</p>
          </div>
        </div>
      </div>
      <div class="st-item" data-animate>
        <div class="st-time">02:00</div>
        <div class="st-dot st-infra"></div>
        <div class="st-card">
          <div class="st-icon"><i class="fas fa-bridge"></i></div>
          <div class="st-content">
            <strong>새벽 3번 교량 진동 이상 감지</strong>
            <p>AI: "90일 내 정밀점검 필요" → <span class="st-highlight">사고 나기 전에 조치</span></p>
          </div>
        </div>
      </div>
    </div>
    <div class="story-quote">
      <div class="sq-inner">
        <i class="fas fa-quote-left sq-icon"></i>
        <p class="sq-text">예전에는 누구도 모른 채 몇 시간이 지나야 발견되곤 했습니다.</p>
        <p class="sq-sub">동네두뇌가 있었다면 달라졌을 이야기입니다.</p>
      </div>
    </div>
  </div>
</section>

<!-- ===== SECTION 9: MEMBER COMPANIES ===== -->
<section class="members" id="members">
  <div class="container">
    <div class="section-header light">
      <div class="section-tag-light">회원사 솔루션</div>
      <h2 class="section-title-light">1,000여 회원사의 기술이<br><span class="text-accent-light">동네두뇌를 움직입니다</span></h2>
    </div>
    <div class="members-grid">
      <div class="member-row" data-animate>
        <div class="mr-module mod-a-color-sm">A 어르신 돌봄</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:90%"><span>45개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-b-color-sm">B 교육</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:100%"><span>80개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-e-color-sm">E 헬스케어</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:75%"><span>60개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-h-color-sm">H 상권·경제</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:50%"><span>40개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-c-color-sm">C 드론·구조물</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:44%"><span>35개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-i-color-sm">I 농업 AI</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:38%"><span>30개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-g-color-sm">G 재난 AI</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:31%"><span>25개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-f-color-sm">F 아동 돌봄</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:25%"><span>20개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-j-color-sm">J 환경 AI</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:25%"><span>20개사</span></div></div>
      </div>
      <div class="member-row" data-animate>
        <div class="mr-module mod-d-color-sm">D 정신건강</div>
        <div class="mr-bar-wrap"><div class="mr-bar" style="width:19%"><span>15개사</span></div></div>
      </div>
    </div>
    <div class="members-cta">
      <p>우리 기업 솔루션을 228개 지자체에 연결하세요</p>
      <a href="https://forms.gle/GOOGLE_FORM_ID" target="_blank" rel="noopener" class="btn-survey" onclick="trackEvent('survey_cta_click','members_section')">
        <i class="fas fa-clipboard-list"></i>
        수요조사 참여하기
      </a>
    </div>
  </div>
</section>

<!-- ===== SECTION 10: PRESS ===== -->
<section class="press" id="press">
  <div class="container">
    <div class="section-header">
      <div class="section-tag">언론 보도</div>
      <h2 class="section-title">언론 보도 · <span class="text-accent">보도자료</span></h2>
    </div>
    <div class="press-grid">
      <div class="press-card" data-animate>
        <div class="press-type">보도자료</div>
        <h4 class="press-title">한국인공지능협회, '2026 지방선거 AI 공약 제안 백서' 발간</h4>
        <p class="press-date">2026.03</p>
        <a href="#" onclick="openDownloadModal(); return false;" class="press-link">
          <i class="fas fa-file-pdf"></i> PDF 다운로드
        </a>
      </div>
      <div class="press-card" data-animate>
        <div class="press-type">백서</div>
        <h4 class="press-title">228개 동네두뇌 — 대한민국 AI 지방자치 마스터플랜 전문</h4>
        <p class="press-date">2026.03</p>
        <a href="#" onclick="openDownloadModal(); return false;" class="press-link">
          <i class="fas fa-download"></i> 백서 다운로드
        </a>
      </div>
      <div class="press-card" data-animate>
        <div class="press-type">자료</div>
        <h4 class="press-title">문의 및 브리핑 요청: policy@koraia.org · 02-713-4800</h4>
        <p class="press-date">언론 취재 환영</p>
        <a href="mailto:policy@koraia.org" class="press-link">
          <i class="fas fa-envelope"></i> 이메일 문의
        </a>
      </div>
    </div>
  </div>
</section>

<!-- ===== SECTION 11: FINAL CTA + FOOTER ===== -->
<section class="final-cta" id="contact">
  <div class="final-cta-inner">
    <div class="fct-quote">
      <i class="fas fa-quote-left"></i>
      가장 먼 곳에 사는 할머니에게<br>가장 먼저 닿는 기술.
      <i class="fas fa-quote-right"></i>
    </div>
    <p class="fct-sub">지금 바로 우리 동네 맞춤형 브리프를 요청해 주십시오.<br>
    <strong>2주 안에 4~8페이지 공약 설계도를 보내드립니다.</strong></p>
    <a href="/brief-request" class="btn-final-cta" onclick="trackEvent('cta_click_final','brief_request')">
      <i class="fas fa-file-alt"></i>
      맞춤 브리프 요청하기
    </a>
    <div class="fct-contacts">
      <a href="mailto:policy@koraia.org"><i class="fas fa-envelope"></i> policy@koraia.org</a>
      <a href="tel:0271344800"><i class="fas fa-phone"></i> 02-713-4800</a>
      <a href="https://www.koraia.org" target="_blank"><i class="fas fa-globe"></i> www.koraia.org</a>
    </div>
  </div>
</section>

<footer class="footer">
  <div class="footer-inner">
    <div class="footer-logo">
      <img src="/static/images/koraia-logo-color.png" alt="한국인공지능협회" class="footer-logo-img">
    </div>
    <div class="footer-links">
      <a href="#">개인정보처리방침</a>
      <a href="#">이용약관</a>
      <a href="/brief-request">브리프 요청</a>
      <a href="https://forms.gle/GOOGLE_FORM_ID" target="_blank" rel="noopener">수요조사</a>
    </div>
    <p class="footer-copy">© 2026 한국인공지능협회. All rights reserved.</p>
  </div>
</footer>

<!-- ===== DOWNLOAD MODAL ===== -->
<div class="modal-overlay" id="downloadModal" onclick="closeModalOutside(event)">
  <div class="modal-box">
    <button class="modal-close" onclick="closeDownloadModal()"><i class="fas fa-times"></i></button>
    <div class="modal-header">
      <div class="modal-icon"><i class="fas fa-file-pdf"></i></div>
      <h3>백서 다운로드</h3>
      <p class="modal-subtitle">228개 동네두뇌, 대한민국을 다시 잇다</p>
    </div>
    <form class="modal-form" onsubmit="submitDownload(event)">
      <div class="form-group">
        <label>성함 <span class="req">*</span></label>
        <input type="text" id="dl-name" placeholder="홍길동" required>
      </div>
      <div class="form-group">
        <label>소속 <span class="req">*</span></label>
        <input type="text" id="dl-org" placeholder="○○시 선거캠프 / ○○구청 / ○○기업" required>
      </div>
      <div class="form-group">
        <label>이메일 <span class="req">*</span></label>
        <input type="email" id="dl-email" placeholder="example@koraia.org" required>
      </div>
      <div class="form-group">
        <label>관심 모듈 (복수 선택)</label>
        <div class="checkbox-grid">
          <label class="cb-item"><input type="checkbox" value="A"> A 어르신 돌봄</label>
          <label class="cb-item"><input type="checkbox" value="B"> B 교육</label>
          <label class="cb-item"><input type="checkbox" value="C"> C 인프라 안전</label>
          <label class="cb-item"><input type="checkbox" value="D"> D 마음 치유</label>
          <label class="cb-item"><input type="checkbox" value="E"> E 건강 지킴이</label>
          <label class="cb-item"><input type="checkbox" value="F"> F 아이 돌봄</label>
          <label class="cb-item"><input type="checkbox" value="G"> G 재난 예보</label>
          <label class="cb-item"><input type="checkbox" value="H"> H 골목경제</label>
          <label class="cb-item"><input type="checkbox" value="I"> I 귀농귀촌</label>
          <label class="cb-item"><input type="checkbox" value="J"> J 환경 파수꾼</label>
        </div>
      </div>
      <div class="form-group">
        <label class="cb-item privacy-cb">
          <input type="checkbox" id="dl-privacy" required>
          <span>개인정보 수집·이용에 동의합니다 <span class="req">*</span></span>
        </label>
      </div>
      <button type="submit" class="btn-modal-submit">
        <i class="fas fa-download"></i> 다운로드
      </button>
    </form>
  </div>
</div>

<!-- ===== SCRIPTS ===== -->
<script src="/static/app.js"></script>
</body>
</html>`)
})

// Brief request page
app.get('/brief-request', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>맞춤 브리프 요청 | 2026 지방선거 AI 공약 백서</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="/static/fa/css/all.min.css?v=640" rel="stylesheet">
  <link rel="stylesheet" href="/static/style.css">
</head>
<body class="sub-page">
<nav class="navbar" id="navbar">
  <div class="nav-inner">
    <a href="/" class="nav-logo">
      <img src="/static/images/koraia-logo-color.png" alt="한국인공지능협회" class="nav-logo-img">
    </a>
    <a href="/" class="nav-back"><i class="fas fa-arrow-left"></i> 메인으로</a>
  </div>
</nav>

<div class="brief-page">
  <div class="brief-hero">
    <div class="bh-badge">맞춤 브리프 요청</div>
    <h1>우리 동네 맞춤형<br>AI 공약 설계도를 받아보세요</h1>
    <p>요청 접수 후 <strong>2주 이내</strong>에 4~8페이지 분량의<br>지자체 맞춤형 AI 공약 브리프를 보내드립니다.</p>
    <div class="bh-steps">
      <div class="bh-step"><span>01</span>폼 작성 (3분)</div>
      <i class="fas fa-arrow-right"></i>
      <div class="bh-step"><span>02</span>협회 검토 (3일)</div>
      <i class="fas fa-arrow-right"></i>
      <div class="bh-step"><span>03</span>브리프 발송 (2주)</div>
    </div>
  </div>

  <div class="brief-form-wrap">
    <form class="brief-form" id="briefForm" onsubmit="submitBrief(event)">
      <div class="bf-section">
        <h3><i class="fas fa-user"></i> 요청자 정보</h3>
        <div class="form-row">
          <div class="form-group">
            <label>성함 <span class="req">*</span></label>
            <input type="text" id="bf-name" placeholder="홍길동" required>
          </div>
          <div class="form-group">
            <label>직함·역할 <span class="req">*</span></label>
            <select id="bf-role" required>
              <option value="">선택해주세요</option>
              <option>후보 본인</option>
              <option>정책특보</option>
              <option>보좌관</option>
              <option>캠프 실무자</option>
              <option>공무원</option>
              <option>기타</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>소속 <span class="req">*</span></label>
            <input type="text" id="bf-org" placeholder="○○시 선거캠프 / ○○구청" required>
          </div>
          <div class="form-group">
            <label>이메일 <span class="req">*</span></label>
            <input type="email" id="bf-email" placeholder="example@domain.com" required>
          </div>
        </div>
        <div class="form-group">
          <label>전화번호</label>
          <input type="tel" id="bf-phone" placeholder="010-0000-0000">
        </div>
      </div>

      <div class="bf-section">
        <h3><i class="fas fa-map-marked-alt"></i> 대상 지자체</h3>
        <div class="region-row">
          <div class="form-group">
            <label>시·도 <span class="req">*</span></label>
            <select id="bf-sido" required onchange="updateSigunguHint(this.value)">
              <option value="">시·도 선택</option>
              <option value="서울특별시">서울특별시</option>
              <option value="부산광역시">부산광역시</option>
              <option value="대구광역시">대구광역시</option>
              <option value="인천광역시">인천광역시</option>
              <option value="광주광역시">광주광역시</option>
              <option value="대전광역시">대전광역시</option>
              <option value="울산광역시">울산광역시</option>
              <option value="세종특별자치시">세종특별자치시</option>
              <option value="경기도">경기도</option>
              <option value="강원특별자치도">강원특별자치도</option>
              <option value="충청북도">충청북도</option>
              <option value="충청남도">충청남도</option>
              <option value="전북특별자치도">전북특별자치도</option>
              <option value="전라남도">전라남도</option>
              <option value="경상북도">경상북도</option>
              <option value="경상남도">경상남도</option>
              <option value="제주특별자치도">제주특별자치도</option>
            </select>
          </div>
          <div class="form-group">
            <label>시·군·구 <span class="req">*</span></label>
            <input type="text" id="bf-sigungu" placeholder="예) 수원시, 종로구, 의성군" required>
            <p class="field-hint" id="bf-sigungu-hint">시·도 선택 후 해당 시·군·구명을 직접 입력해주세요.</p>
          </div>
        </div>
      </div>

      <div class="bf-section">
        <h3><i class="fas fa-puzzle-piece"></i> 관심 모듈 (복수 선택 가능)</h3>
        <div class="module-checkbox-grid">
          <label class="mcb-item"><input type="checkbox" value="A"> <span class="mcb-code mod-a-color">A</span> 어르신 돌봄</label>
          <label class="mcb-item"><input type="checkbox" value="B"> <span class="mcb-code mod-b-color">B</span> 교육</label>
          <label class="mcb-item"><input type="checkbox" value="C"> <span class="mcb-code mod-c-color">C</span> 인프라 안전</label>
          <label class="mcb-item"><input type="checkbox" value="D"> <span class="mcb-code mod-d-color">D</span> 마음 치유</label>
          <label class="mcb-item"><input type="checkbox" value="E"> <span class="mcb-code mod-e-color">E</span> 건강 지킴이</label>
          <label class="mcb-item"><input type="checkbox" value="F"> <span class="mcb-code mod-f-color">F</span> 아이 돌봄</label>
          <label class="mcb-item"><input type="checkbox" value="G"> <span class="mcb-code mod-g-color">G</span> 재난 예보</label>
          <label class="mcb-item"><input type="checkbox" value="H"> <span class="mcb-code mod-h-color">H</span> 골목경제</label>
          <label class="mcb-item"><input type="checkbox" value="I"> <span class="mcb-code mod-i-color">I</span> 귀농귀촌</label>
          <label class="mcb-item"><input type="checkbox" value="J"> <span class="mcb-code mod-j-color">J</span> 환경 파수꾼</label>
          <label class="mcb-item mcb-all"><input type="checkbox" value="ALL"> <span class="mcb-code mod-all-color">?</span> 잘 모르겠음, 추천 바람</label>
        </div>
      </div>

      <div class="bf-section">
        <h3><i class="fas fa-comment-alt"></i> 요청 사항</h3>
        <div class="form-group">
          <label>추가 메모 (선택)</label>
          <textarea id="bf-memo" rows="4" placeholder="지역 특성, 핵심 현안, 특별히 강조하고 싶은 사항 등을 자유롭게 적어주세요."></textarea>
        </div>
        <div class="form-group">
          <label class="cb-item privacy-cb">
            <input type="checkbox" id="bf-privacy" required>
            <span>개인정보 수집·이용에 동의합니다 (브리프 발송 목적, 1년 보관) <span class="req">*</span></span>
          </label>
        </div>
      </div>

      <button type="submit" class="btn-brief-submit">
        <i class="fas fa-paper-plane"></i>
        브리프 요청 제출
      </button>
    </form>
  </div>
</div>

<footer class="footer">
  <div class="footer-inner">
    <div class="footer-logo">
      <img src="/static/images/koraia-logo-color.png" alt="한국인공지능협회" class="footer-logo-img">
    </div>
    <p class="footer-copy">© 2026 한국인공지능협회 · policy@koraia.org · 02-713-4800</p>
  </div>
</footer>
<script>
function updateSigunguHint(sido) {
  const hint = document.getElementById('bf-sigungu-hint');
  const input = document.getElementById('bf-sigungu');
  if (!hint || !input) return;
  const hints = {
    '서울특별시': '예) 종로구, 강남구, 마포구 등 25개 자치구 중 입력',
    '부산광역시': '예) 해운대구, 사하구, 기장군 등 16개 구·군 중 입력',
    '대구광역시': '예) 중구, 달서구, 달성군 등 8개 구·군 중 입력',
    '인천광역시': '예) 남동구, 연수구, 강화군 등 10개 구·군 중 입력',
    '광주광역시': '예) 동구, 서구, 북구 등 5개 자치구 중 입력',
    '대전광역시': '예) 유성구, 서구, 대덕구 등 5개 자치구 중 입력',
    '울산광역시': '예) 남구, 북구, 울주군 등 5개 구·군 중 입력',
    '세종특별자치시': '세종특별자치시는 단일 기초지자체입니다.',
    '경기도': '예) 수원시, 성남시, 용인시 등 31개 시·군 중 입력',
    '강원특별자치도': '예) 춘천시, 강릉시, 횡성군 등 18개 시·군 중 입력',
    '충청북도': '예) 청주시, 충주시, 보은군 등 11개 시·군 중 입력',
    '충청남도': '예) 천안시, 아산시, 홍성군 등 15개 시·군 중 입력',
    '전북특별자치도': '예) 전주시, 익산시, 고창군 등 14개 시·군 중 입력',
    '전라남도': '예) 목포시, 여수시, 순천시 등 22개 시·군 중 입력',
    '경상북도': '예) 포항시, 경주시, 안동시 등 23개 시·군 중 입력',
    '경상남도': '예) 창원시, 진주시, 거제시 등 18개 시·군 중 입력',
    '제주특별자치도': '예) 제주시, 서귀포시 중 입력',
  };
  hint.textContent = hints[sido] || '시·도 선택 후 해당 시·군·구명을 직접 입력해주세요.';
  input.placeholder = sido ? '시·군·구명 직접 입력' : '예) 수원시, 종로구, 의성군';
}
</script>
<script src="/static/app.js"></script>
</body>
</html>`)
})

// Survey page - 구글 폼으로 리다이렉트
app.get('/survey', (c) => {
  return c.redirect('https://forms.gle/GOOGLE_FORM_ID', 302)
})

// Survey page (legacy - kept for reference)
app.get('/survey-legacy', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>회원기업 수요조사 | 2026 지방선거 AI 공약 백서</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="/static/fa/css/all.min.css?v=640" rel="stylesheet">
  <link rel="stylesheet" href="/static/style.css">
</head>
<body class="sub-page">
<nav class="navbar" id="navbar">
  <div class="nav-inner">
    <a href="/" class="nav-logo">
      <img src="/static/images/koraia-logo-color.png" alt="한국인공지능협회" class="nav-logo-img">
    </a>
    <a href="/" class="nav-back"><i class="fas fa-arrow-left"></i> 메인으로</a>
  </div>
</nav>
<div class="brief-page">
  <div class="brief-hero survey-hero">
    <div class="bh-badge survey-badge">회원기업 수요조사</div>
    <h1>우리 기업 솔루션을<br>228개 지자체에 연결하세요</h1>
    <p>회원사 수요조사에 참여하시면, 해당 모듈의<br>지자체 발주 시 우선 매칭 기회를 드립니다.</p>
  </div>
  <div class="brief-form-wrap">
    <form class="brief-form" onsubmit="submitSurvey(event)">
      <div class="bf-section">
        <h3><i class="fas fa-building"></i> 기업 정보</h3>
        <div class="form-row">
          <div class="form-group">
            <label>기업명 <span class="req">*</span></label>
            <input type="text" id="sv-company" placeholder="(주)○○AI" required>
          </div>
          <div class="form-group">
            <label>대표자·담당자 <span class="req">*</span></label>
            <input type="text" id="sv-name" placeholder="홍길동" required>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>이메일 <span class="req">*</span></label>
            <input type="email" id="sv-email" placeholder="example@company.com" required>
          </div>
          <div class="form-group">
            <label>전화번호</label>
            <input type="tel" id="sv-phone" placeholder="02-0000-0000">
          </div>
        </div>
      </div>
      <div class="bf-section">
        <h3><i class="fas fa-cogs"></i> 대응 가능 모듈</h3>
        <div class="module-checkbox-grid">
          <label class="mcb-item"><input type="checkbox" value="A"> <span class="mcb-code mod-a-color">A</span> 어르신 돌봄 (돌봄로봇·스마트홈)</label>
          <label class="mcb-item"><input type="checkbox" value="B"> <span class="mcb-code mod-b-color">B</span> 교육 (에듀테크)</label>
          <label class="mcb-item"><input type="checkbox" value="C"> <span class="mcb-code mod-c-color">C</span> 인프라 안전 (드론·구조물 AI)</label>
          <label class="mcb-item"><input type="checkbox" value="D"> <span class="mcb-code mod-d-color">D</span> 마음 치유 (정신건강 AI)</label>
          <label class="mcb-item"><input type="checkbox" value="E"> <span class="mcb-code mod-e-color">E</span> 건강 지킴이 (헬스케어 AI)</label>
          <label class="mcb-item"><input type="checkbox" value="F"> <span class="mcb-code mod-f-color">F</span> 아이 돌봄 (아동 안전)</label>
          <label class="mcb-item"><input type="checkbox" value="G"> <span class="mcb-code mod-g-color">G</span> 재난 예보 (재난 AI)</label>
          <label class="mcb-item"><input type="checkbox" value="H"> <span class="mcb-code mod-h-color">H</span> 골목경제 (상권·경제 AI)</label>
          <label class="mcb-item"><input type="checkbox" value="I"> <span class="mcb-code mod-i-color">I</span> 귀농귀촌 (농업 AI)</label>
          <label class="mcb-item"><input type="checkbox" value="J"> <span class="mcb-code mod-j-color">J</span> 환경 파수꾼 (환경 AI)</label>
        </div>
      </div>
      <div class="bf-section">
        <h3><i class="fas fa-info-circle"></i> 솔루션 소개</h3>
        <div class="form-group">
          <label>주요 솔루션 및 레퍼런스 (선택)</label>
          <textarea id="sv-desc" rows="4" placeholder="주요 제품/서비스명, 공공기관 납품 경험, 기술 특장점 등을 간략히 소개해주세요."></textarea>
        </div>
        <div class="form-group">
          <label class="cb-item privacy-cb">
            <input type="checkbox" id="sv-privacy" required>
            <span>개인정보 수집·이용에 동의합니다 <span class="req">*</span></span>
          </label>
        </div>
      </div>
      <button type="submit" class="btn-brief-submit survey-submit">
        <i class="fas fa-paper-plane"></i>
        수요조사 제출
      </button>
    </form>
  </div>
</div>
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-logo"><img src="/static/images/koraia-logo-color.png" alt="한국인공지능협회" class="footer-logo-img"></div>
    <p class="footer-copy">© 2026 한국인공지능협회 · policy@koraia.org · 02-713-4800</p>
  </div>
</footer>
<script src="/static/app.js"></script>
</body>
</html>`)
})

// API: form submissions (log to console in dev)
app.post('/api/download-lead', async (c) => {
  const data = await c.req.json()
  console.log('[Download Lead]', data)
  return c.json({ success: true, message: '접수되었습니다.' })
})

app.post('/api/brief-request', async (c) => {
  const data = await c.req.json()
  console.log('[Brief Request]', data)
  return c.json({ success: true, message: '브리프 요청이 접수되었습니다.' })
})

app.post('/api/survey', async (c) => {
  const data = await c.req.json()
  console.log('[Survey]', data)
  return c.json({ success: true, message: '수요조사가 접수되었습니다.' })
})

export default app
