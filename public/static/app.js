/* ===============================================
   2026 지방선거 AI 백서 랜딩페이지 - 앱 스크립트
   =============================================== */

// ── GA4 이벤트 트래킹 ──
function trackEvent(eventName, value) {
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, { value: value });
  }
  console.log('[GA4]', eventName, value);
}

// ── 네비게이션 스크롤 효과 ──
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── 모바일 메뉴 토글 ──
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

// ── 비전 탭 전환 ──
function switchVisionTab(index) {
  document.querySelectorAll('.vtab').forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
  });
  document.querySelectorAll('.vpanel').forEach((panel, i) => {
    panel.classList.toggle('active', i === index);
  });
  trackEvent('vision_tab_click', index);
}

// ── 모듈 아코디언 ──
function toggleModule(id) {
  const detail = document.getElementById(id);
  const arrow = document.getElementById('arrow-' + id);
  if (!detail) return;

  const isOpen = detail.classList.contains('open');

  // 모두 닫기
  document.querySelectorAll('.module-detail').forEach(d => d.classList.remove('open'));
  document.querySelectorAll('.module-arrow').forEach(a => a.classList.remove('open'));

  if (!isOpen) {
    detail.classList.add('open');
    if (arrow) arrow.classList.add('open');
    trackEvent('module_card_click', id.replace('mod-', '').toUpperCase());
  }
}

// ── 다운로드 모달 ──
function openDownloadModal() {
  const modal = document.getElementById('downloadModal');
  if (modal) modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  trackEvent('cta_click_hero', 'download_modal_open');
}

function closeDownloadModal() {
  const modal = document.getElementById('downloadModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(event) {
  if (event.target === document.getElementById('downloadModal')) {
    closeDownloadModal();
  }
}

// ── 다운로드 폼 제출 ──
async function submitDownload(event) {
  event.preventDefault();

  const name = document.getElementById('dl-name')?.value;
  const org = document.getElementById('dl-org')?.value;
  const email = document.getElementById('dl-email')?.value;
  const privacy = document.getElementById('dl-privacy')?.checked;

  if (!name || !org || !email || !privacy) return;

  const modules = [];
  document.querySelectorAll('#downloadModal input[type="checkbox"]:not(#dl-privacy):checked').forEach(cb => {
    modules.push(cb.value);
  });

  try {
    await fetch('/api/download-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, org, email, modules, timestamp: new Date().toISOString() })
    });
  } catch (e) { /* silent */ }

  trackEvent('whitepaper_download', email);
  closeDownloadModal();

  // 실제 PDF 다운로드 (백서 파일이 있을 경우)
  const link = document.createElement('a');
  link.href = 'https://www.genspark.ai/api/files/s/99vEmwLL';
  link.download = '228개동네두뇌_2026지방선거AI백서.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('백서 다운로드가 시작됩니다. 감사합니다!', 'success');
}

// ── 브리프 요청 폼 제출 ──
async function submitBrief(event) {
  event.preventDefault();

  const name = document.getElementById('bf-name')?.value;
  const role = document.getElementById('bf-role')?.value;
  const org = document.getElementById('bf-org')?.value;
  const email = document.getElementById('bf-email')?.value;
  const phone = document.getElementById('bf-phone')?.value;
  const sido = document.getElementById('bf-sido')?.value;
  const sigungu = document.getElementById('bf-sigungu')?.value?.trim();
  const region = sido && sigungu ? `${sido} ${sigungu}` : (sido || sigungu || '');
  const memo = document.getElementById('bf-memo')?.value;
  const privacy = document.getElementById('bf-privacy')?.checked;

  if (!name || !role || !org || !email || !sido || !sigungu || !privacy) {
    showToast('필수 항목을 모두 입력해 주세요. (시·도 및 시·군·구 필수)', 'error');
    return;
  }

  const modules = [];
  document.querySelectorAll('#briefForm input[type="checkbox"]:not(#bf-privacy):checked').forEach(cb => {
    modules.push(cb.value);
  });

  const btn = document.querySelector('.btn-brief-submit');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 제출 중...'; }

  try {
    await fetch('/api/brief-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, role, org, email, phone, region, modules, memo, timestamp: new Date().toISOString() })
    });

    trackEvent('brief_request_submit', region);

    const form = document.querySelector('.brief-form-wrap');
    if (form) {
      form.innerHTML = `
        <div class="success-message">
          <i class="fas fa-check-circle"></i>
          <h3>브리프 요청이 접수되었습니다!</h3>
          <p><strong>${name}</strong>님, 접수해 주셔서 감사합니다.<br>
          <strong>${region}</strong> 맞춤 AI 공약 브리프를 <strong>2주 이내에</strong> 이메일로 보내드리겠습니다.<br><br>
          문의: policy@koraia.org · 02-713-4800</p>
        </div>
      `;
    }
  } catch (e) {
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> 브리프 요청 제출'; }
    showToast('제출 중 오류가 발생했습니다. 다시 시도해 주세요.', 'error');
  }
}

// ── 수요조사 폼 제출 ──
async function submitSurvey(event) {
  event.preventDefault();

  const company = document.getElementById('sv-company')?.value;
  const name = document.getElementById('sv-name')?.value;
  const email = document.getElementById('sv-email')?.value;
  const phone = document.getElementById('sv-phone')?.value;
  const desc = document.getElementById('sv-desc')?.value;
  const privacy = document.getElementById('sv-privacy')?.checked;

  if (!company || !name || !email || !privacy) {
    showToast('필수 항목을 모두 입력해 주세요.', 'error');
    return;
  }

  const modules = [];
  document.querySelectorAll('input[type="checkbox"]:not(#sv-privacy):checked').forEach(cb => {
    modules.push(cb.value);
  });

  const btn = document.querySelector('.survey-submit');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 제출 중...'; }

  try {
    await fetch('/api/survey', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company, name, email, phone, modules, desc, timestamp: new Date().toISOString() })
    });

    trackEvent('survey_submit', company);

    const form = document.querySelector('.brief-form-wrap');
    if (form) {
      form.innerHTML = `
        <div class="success-message">
          <i class="fas fa-check-circle"></i>
          <h3>수요조사 접수가 완료되었습니다!</h3>
          <p><strong>${company}</strong>의 솔루션 정보가 등록되었습니다.<br>
          해당 모듈 관련 지자체 발주 시 우선 매칭 기회를 드리겠습니다.<br><br>
          문의: policy@koraia.org · 02-713-4800</p>
        </div>
      `;
    }
  } catch (e) {
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> 수요조사 제출'; }
    showToast('제출 중 오류가 발생했습니다. 다시 시도해 주세요.', 'error');
  }
}

// ── 토스트 알림 ──
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
    <span>${message}</span>
  `;
  toast.style.cssText = `
    position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%) translateY(100px);
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#1a56db'};
    color: white; padding: 0.9rem 1.8rem; border-radius: 99px; font-weight: 600;
    font-family: 'Noto Sans KR', sans-serif; font-size: 0.9rem;
    display: flex; align-items: center; gap: 0.6rem; z-index: 99999;
    box-shadow: 0 8px 25px rgba(0,0,0,0.25);
    transition: transform 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(0)'; }, 10);
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(100px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ── 카운트업 애니메이션 ──
function animateCountUp(el, target) {
  const duration = 1800;
  const start = performance.now();
  const format = (n) => n >= 10000 ? Math.round(n).toLocaleString() : Math.round(n).toString();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(target * ease);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = format(target);
  }
  requestAnimationFrame(update);
}

// ── Intersection Observer (스크롤 진입 애니메이션) ──
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

const animateObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in-view'), i * 80);
      animateObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const els = entry.target.querySelectorAll('[data-count]');
      els.forEach(el => {
        const target = parseFloat(el.dataset.count);
        animateCountUp(el, target);
      });
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

// ── GA4 스크롤 깊이 추적 ──
const scrollDepths = [25, 50, 75, 100];
const trackedDepths = new Set();

window.addEventListener('scroll', function () {
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  scrollDepths.forEach(depth => {
    if (scrolled >= depth && !trackedDepths.has(depth)) {
      trackedDepths.add(depth);
      trackEvent('scroll_depth', depth + '%');
    }
  });
});

// ── 부드러운 앵커 스크롤 ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = document.querySelector('.navbar')?.offsetHeight || 70;
      window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
    }
  });
});

// ── 초기화 ──
document.addEventListener('DOMContentLoaded', function () {
  // 애니메이션 요소 관찰 시작
  document.querySelectorAll('[data-animate]').forEach(el => animateObserver.observe(el));

  // 카운트업 섹션 관찰
  const crisisSection = document.querySelector('.crisis');
  if (crisisSection) countObserver.observe(crisisSection);

  // 재원 섹션 바 애니메이션
  const financeSection = document.querySelector('.finance');
  if (financeSection) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.fp-bar').forEach(bar => {
            const w = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => { bar.style.width = w; }, 100);
          });
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    barObserver.observe(financeSection);
  }

  // 멤버 바 애니메이션
  const membersSection = document.querySelector('.members');
  if (membersSection) {
    const memberBarObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.mr-bar').forEach((bar, i) => {
            const w = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => { bar.style.width = w; }, 200 + i * 80);
          });
          memberBarObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    memberBarObserver.observe(membersSection);
  }

  // 네비게이션 active 스크롤 추적
  const sections = document.querySelectorAll('section[id]');
  if (sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.nav-links a').forEach(link => {
            link.style.color = link.getAttribute('href') === '#' + id
              ? 'white'
              : 'rgba(255,255,255,0.75)';
          });
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => navObserver.observe(s));
  }
});
