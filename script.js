// ===================================
// 햄버거 메뉴 토글
// ===================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 메뉴 링크 클릭 시 메뉴 닫기
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===================================
// 스크롤 시 헤더 배경 변경
// ===================================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ===================================
// 부드러운 스크롤
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// CTA 버튼 클릭 시 About 섹션으로 이동
// ===================================
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
    const aboutSection = document.querySelector('#about');
    const headerHeight = document.querySelector('.header').offsetHeight;
    const targetPosition = aboutSection.offsetTop - headerHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
});

// ===================================
// Contact 폼 제출 이벤트
// ===================================
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // 폼 데이터 수집
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // 콘솔에 출력 (실제로는 서버로 전송)
    console.log('Form submitted:', { name, email, message });
    
    // 성공 메시지 표시
    alert('메시지가 성공적으로 전송되었습니다! 🎄\n따뜻한 크리스마스 되세요.');
    
    // 폼 초기화
    contactForm.reset();
});

// ===================================
// 눈 내리는 효과 생성
// ===================================
function createSnowflake() {
    const snowContainer = document.querySelector('.snow-container');
    if (!snowContainer) return;
    
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    const size = Math.random() * 5 + 2;
    const startPosition = Math.random() * window.innerWidth;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 5;
    
    snowflake.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${startPosition}px;
        animation: snowfall ${duration}s linear ${delay}s infinite;
    `;
    
    snowContainer.appendChild(snowflake);
}

// 눈송이 50개 생성
for (let i = 0; i < 50; i++) {
    createSnowflake();
}

// ===================================
// 갤러리 이미지 클릭 시 확대 (라이트박스)
// ===================================
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        
        const content = document.createElement('div');
        content.className = 'lightbox-content';
        
        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'close-lightbox';
        closeBtn.innerHTML = '&times;';
        
        content.appendChild(closeBtn);
        content.appendChild(lightboxImg);
        lightbox.appendChild(content);
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // 닫기 버튼 클릭
        closeBtn.addEventListener('click', () => {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        });
        
        // 배경 클릭 시 닫기
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.remove();
                document.body.style.overflow = 'auto';
            }
        });
    });
});

// ===================================
// 스크롤 진행 표시
// ===================================
const scrollIndicator = document.querySelector('.scroll-indicator');

window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollIndicator.style.width = scrollPercent + '%';
});

// ===================================
// 페이지 로드 완료 시
// ===================================
window.addEventListener('load', () => {
    console.log('🎄 Merry Christmas! 페이지가 성공적으로 로드되었습니다.');
});

// ===================================
// 스크롤 애니메이션 (선택적)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 애니메이션을 적용할 요소들
document.querySelectorAll('.about-content, .gallery-item, .contact-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// 갤러리 아이템 순차 애니메이션
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
});
