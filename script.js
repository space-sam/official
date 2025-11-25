// ============================================
// SPACESAM - Creative Content Studio
// Advanced Interactive JavaScript
// ============================================

// ============================================
// Portfolio Data - YouTube Videos
// ============================================
const portfolioData = [
    {
        id: 1,
        title: '브랜드 필름 - 라이프스타일',
        category: 'brand',
        client: 'Fashion Brand',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-running-above-the-clouds-1200-large.mp4',
        large: true
    },
    {
        id: 2,
        title: '테크 스타트업 소개',
        category: 'brand',
        client: 'Tech Startup',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-city-11748-large.mp4',
        large: false
    },
    {
        id: 3,
        title: '여행 브이로그',
        category: 'youtube',
        client: 'Travel Channel',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-going-down-a-curved-highway-down-a-mountain-41576-large.mp4',
        large: false
    },
    {
        id: 4,
        title: '화장품 광고 캠페인',
        category: 'ad',
        client: 'Beauty Brand',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-modeling-with-colorful-smoke-bombs-4795-large.mp4',
        large: true
    },
    {
        id: 5,
        title: '푸드 콘텐츠',
        category: 'youtube',
        client: 'Food Channel',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-coffee-in-a-cup-seen-up-close-21548-large.mp4',
        large: false
    },
    {
        id: 6,
        title: '자동차 런칭 필름',
        category: 'ad',
        client: 'Auto Brand',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-red-sports-car-drifting-on-a-track-28546-large.mp4',
        large: false
    },
    {
        id: 7,
        title: '인디 아티스트 MV',
        category: 'mv',
        client: 'Indie Artist',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-at-a-concert-4819-large.mp4',
        large: false
    },
    {
        id: 8,
        title: 'K-POP 퍼포먼스',
        category: 'mv',
        client: 'K-Pop Group',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-girl-dancing-happily-in-a-field-at-sunset-1230-large.mp4',
        large: false
    },
    {
        id: 9,
        title: '럭셔리 브랜드 필름',
        category: 'brand',
        client: 'Luxury Brand',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxury-watch-close-up-on-table-4068-large.mp4',
        large: false
    },
    {
        id: 10,
        title: '테크 제품 광고',
        category: 'ad',
        client: 'Tech Company',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-laptop-in-an-office-4815-large.mp4',
        large: false
    },
    {
        id: 11,
        title: '라이프스타일 브이로그',
        category: 'youtube',
        client: 'Lifestyle Creator',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-vlogging-over-a-city-background-702-large.mp4',
        large: false
    },
    {
        id: 12,
        title: '패션 브랜드 룩북',
        category: 'brand',
        client: 'Fashion House',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-stylish-woman-in-sunglasses-looking-away-39878-large.mp4',
        large: false
    }
];

// ============================================
// Initialize App
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCustomCursor();
    initMagneticButtons();
    initNavigation();
    initMobileMenu();
    initPortfolio();
    initVideoModal();
    initShareModal();
    initServiceAccordion();
    initCounterAnimation();
    initScrollAnimations();
    initContactForm();
    initSmoothScroll();
    initServiceVideoHover();
    initThemeToggle();
});

// ============================================
// Theme Management
// ============================================
function initTheme() {
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
}

function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');

    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Add animation class
        themeToggle.style.transform = 'rotate(360deg) scale(1.1)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 300);
    });
}

// ============================================
// Custom Cursor
// ============================================
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const cursorText = document.querySelector('.cursor-text');

    if (!cursor || window.innerWidth <= 1024) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Update mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Instant update for dot
        cursorDot.style.setProperty('--mouse-x', `${mouseX}px`);
        cursorDot.style.setProperty('--mouse-y', `${mouseY}px`);
        cursorText.style.setProperty('--mouse-x', `${mouseX}px`);
        cursorText.style.setProperty('--mouse-y', `${mouseY}px`);
    });

    // Smooth follow for outline
    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.setProperty('--mouse-x', `${outlineX}px`);
        cursorOutline.style.setProperty('--mouse-y', `${outlineY}px`);

        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Hover states
    const hoverElements = document.querySelectorAll('a, button, .filter-tag');
    const videoElements = document.querySelectorAll('.work-item, .hero-reel-btn, .video-play-btn');

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    videoElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-video');
            cursorText.textContent = 'Play';
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-video');
        });
    });
}

// ============================================
// Magnetic Buttons
// ============================================
function initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.magnetic');

    if (window.innerWidth <= 1024) return;

    magneticElements.forEach(el => {
        const strength = el.dataset.strength || 20;

        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = (e.clientX - centerX) / rect.width;
            const deltaY = (e.clientY - centerY) / rect.height;

            el.style.transform = `translate(${deltaX * strength}px, ${deltaY * strength}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
            el.style.transition = 'transform 0.4s cubic-bezier(0.19, 1, 0.22, 1)';
        });

        el.addEventListener('mouseenter', () => {
            el.style.transition = 'none';
        });
    });
}

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ============================================
// Mobile Menu - Slide-in Sidebar
// ============================================
function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const backdrop = document.querySelector('.mobile-menu-backdrop');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMenu() {
        toggle.classList.add('active');
        mobileMenu.classList.add('active');
        backdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        toggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        backdrop.classList.remove('active');
        document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close on backdrop click
    backdrop.addEventListener('click', closeMenu);

    // Close on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ============================================
// Portfolio
// ============================================
function initPortfolio() {
    const grid = document.querySelector('.works-grid');
    const filterTags = document.querySelectorAll('.filter-tag');

    // Render initial portfolio
    renderPortfolio(portfolioData);

    // Filter functionality
    filterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            // Update active state
            filterTags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');

            const filter = tag.dataset.filter;
            const filtered = filter === 'all'
                ? portfolioData
                : portfolioData.filter(item => item.category === filter);

            // Animate out
            grid.style.opacity = '0';
            grid.style.transform = 'translateY(20px)';

            setTimeout(() => {
                renderPortfolio(filtered);
                grid.style.opacity = '1';
                grid.style.transform = 'translateY(0)';
            }, 300);
        });
    });
}

function renderPortfolio(items) {
    const grid = document.querySelector('.works-grid');

    grid.innerHTML = items.map((item, index) => `
        <div class="work-item ${item.large ? 'large' : ''}"
             data-video-id="${item.videoId}"
             data-index="${index}">
            <div class="work-thumbnail">
                <video
                    src="${item.videoUrl}"
                    muted
                    loop
                    playsinline
                    poster="https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg"
                ></video>
            </div>
            <div class="work-overlay">
                <span class="work-category">${getCategoryName(item.category)}</span>
                <h3 class="work-title">${item.title}</h3>
                <span class="work-client">${item.client}</span>
            </div>
            <div class="work-play">
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
        </div>
    `).join('');

    // Add hover video play
    initWorkItemHover();

    // Re-init cursor for new elements
    initVideoCursor();
}

function initWorkItemHover() {
    const workItems = document.querySelectorAll('.work-item');

    workItems.forEach(item => {
        const video = item.querySelector('video');

        item.addEventListener('mouseenter', () => {
            if (video) {
                video.currentTime = 0;
                video.play().catch(() => {});
            }
        });

        item.addEventListener('mouseleave', () => {
            if (video) {
                video.pause();
            }
        });

        item.addEventListener('click', () => {
            const videoId = item.dataset.videoId;
            const projectIndex = parseInt(item.dataset.index);
            const projectId = portfolioData[projectIndex]?.id;
            if (projectId) {
                updateUrlWithProject(projectId);
            }
            openVideoModal(videoId);
        });
    });
}

function initVideoCursor() {
    const videoElements = document.querySelectorAll('.work-item');
    const cursorText = document.querySelector('.cursor-text');

    if (window.innerWidth <= 1024) return;

    videoElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-video');
            if (cursorText) cursorText.textContent = 'Play';
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-video');
        });
    });
}

function getCategoryName(category) {
    const names = {
        brand: '브랜드 필름',
        youtube: '유튜브',
        ad: '광고',
        mv: '뮤직비디오'
    };
    return names[category] || category;
}

// ============================================
// Video Modal
// ============================================
function initVideoModal() {
    const modal = document.getElementById('videoModal');
    const backdrop = modal.querySelector('.modal-backdrop');
    const closeBtn = modal.querySelector('.modal-close');

    // Hero reel button
    const reelBtn = document.querySelector('.hero-reel-btn');
    if (reelBtn) {
        reelBtn.addEventListener('click', () => {
            openVideoModal('dQw4w9WgXcQ'); // Replace with actual showreel
        });
    }

    // About video button
    const aboutPlayBtn = document.querySelector('.video-play-btn');
    if (aboutPlayBtn) {
        const wrapper = aboutPlayBtn.closest('.video-wrapper');
        if (wrapper) {
            aboutPlayBtn.addEventListener('click', () => {
                const videoId = wrapper.dataset.videoId;
                openVideoModal(videoId);
            });
        }
    }

    // Close events
    closeBtn.addEventListener('click', closeVideoModal);
    backdrop.addEventListener('click', closeVideoModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeVideoModal();
    });
}

function openVideoModal(videoId) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('modalVideo');

    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('modalVideo');

    iframe.src = '';
    modal.classList.remove('active');
    document.body.style.overflow = '';

    // Clear URL parameter
    currentProjectId = null;
    const baseUrl = window.location.origin + window.location.pathname;
    window.history.pushState({}, '', baseUrl);
}

// ============================================
// Service Accordion
// ============================================
function initServiceAccordion() {
    const serviceItems = document.querySelectorAll('.service-item');

    serviceItems.forEach(item => {
        const header = item.querySelector('.service-header');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all others
            serviceItems.forEach(i => i.classList.remove('active'));

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ============================================
// Service Video Hover
// ============================================
function initServiceVideoHover() {
    const serviceItems = document.querySelectorAll('.service-item');

    serviceItems.forEach(item => {
        const video = item.querySelector('.service-preview video');

        if (video) {
            item.addEventListener('mouseenter', () => {
                video.currentTime = 0;
                video.play().catch(() => {});
            });

            item.addEventListener('mouseleave', () => {
                video.pause();
            });
        }
    });
}

// ============================================
// Counter Animation
// ============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.count);
    const duration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    const easeOutQuad = t => t * (2 - t);

    let frame = 0;
    const animate = () => {
        frame++;
        const progress = easeOutQuad(frame / totalFrames);
        const current = Math.round(target * progress);

        element.textContent = current;

        if (frame < totalFrames) {
            requestAnimationFrame(animate);
        } else {
            element.textContent = target;
        }
    };

    animate();
}

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    // Add reveal class to elements
    const revealElements = document.querySelectorAll(
        '.section-header, .about-left, .about-right, .about-video, ' +
        '.contact-left, .contact-right, .footer-top'
    );

    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    // Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // Parallax effect for hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroVideo = document.querySelector('.hero-video');

        if (heroVideo && scrolled < window.innerHeight) {
            heroVideo.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// ============================================
// Contact Form
// ============================================
function initContactForm() {
    const form = document.querySelector('.contact-form');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('.submit-btn');
        const btnText = btn.querySelector('.btn-text');
        const originalText = btnText.textContent;

        // Simulate submission
        btnText.textContent = 'Sending...';
        btn.style.pointerEvents = 'none';

        setTimeout(() => {
            btnText.textContent = 'Sent!';
            btn.style.background = 'linear-gradient(135deg, #B5F5E0 0%, #A8D8FF 100%)';

            setTimeout(() => {
                btnText.textContent = originalText;
                btn.style.background = '';
                btn.style.pointerEvents = '';
                form.reset();
            }, 2000);
        }, 1500);
    });
}

// ============================================
// Smooth Scroll
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Utility Functions
// ============================================
function lerp(start, end, factor) {
    return start + (end - start) * factor;
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// ============================================
// Portfolio Management
// ============================================

/**
 * Add new portfolio item
 * @param {Object} item - Portfolio item data
 *
 * Example:
 * addPortfolioItem({
 *     title: 'New Brand Film',
 *     category: 'brand',
 *     client: 'Client Name',
 *     videoId: 'YOUTUBE_VIDEO_ID',
 *     videoUrl: 'https://example.com/preview.mp4',
 *     large: false
 * });
 */
function addPortfolioItem(item) {
    const newItem = {
        id: portfolioData.length + 1,
        title: item.title,
        category: item.category,
        client: item.client || '',
        videoId: item.videoId,
        videoUrl: item.videoUrl || `https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg`,
        large: item.large || false
    };

    portfolioData.push(newItem);
    renderPortfolio(portfolioData);

    console.log('Portfolio item added:', newItem);
}

/**
 * Extract YouTube video ID from URL
 * @param {string} url - YouTube URL
 * @returns {string|null} - Video ID
 */
function extractYouTubeId(url) {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }

    return null;
}

// ============================================
// Share Modal
// ============================================
let currentProjectId = null;

function initShareModal() {
    const shareBtn = document.getElementById('shareBtn');
    const shareModal = document.getElementById('shareModal');
    const shareModalBackdrop = shareModal.querySelector('.share-modal-backdrop');
    const shareModalClose = shareModal.querySelector('.share-modal-close');
    const copyBtn = document.getElementById('copyBtn');
    const shareUrl = document.getElementById('shareUrl');

    // Open share modal
    shareBtn.addEventListener('click', () => {
        openShareModal();
    });

    // Close share modal
    shareModalClose.addEventListener('click', closeShareModal);
    shareModalBackdrop.addEventListener('click', closeShareModal);

    // Copy URL
    copyBtn.addEventListener('click', () => {
        shareUrl.select();
        navigator.clipboard.writeText(shareUrl.value).then(() => {
            const copyIcon = copyBtn.querySelector('.copy-icon');
            const checkIcon = copyBtn.querySelector('.check-icon');
            const btnText = copyBtn.querySelector('span');

            copyIcon.style.display = 'none';
            checkIcon.style.display = 'block';
            btnText.textContent = 'Copied!';
            copyBtn.classList.add('copied');

            setTimeout(() => {
                copyIcon.style.display = 'block';
                checkIcon.style.display = 'none';
                btnText.textContent = 'Copy';
                copyBtn.classList.remove('copied');
            }, 2000);
        });
    });

    // Social share buttons
    document.getElementById('shareKakao').addEventListener('click', (e) => {
        e.preventDefault();
        const url = shareUrl.value;
        window.open(`https://sharer.kakao.com/talk/friends/picker/link?app_key=YOUR_KAKAO_KEY&request_url=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
    });

    document.getElementById('shareTwitter').addEventListener('click', (e) => {
        e.preventDefault();
        const url = shareUrl.value;
        const project = portfolioData.find(p => p.id === currentProjectId);
        const text = project ? `${project.title} by SPACESAM` : 'Check out this project by SPACESAM';
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank', 'width=600,height=400');
    });

    document.getElementById('shareFacebook').addEventListener('click', (e) => {
        e.preventDefault();
        const url = shareUrl.value;
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
    });

    document.getElementById('shareLinkedIn').addEventListener('click', (e) => {
        e.preventDefault();
        const url = shareUrl.value;
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
    });

    // Check URL for project parameter on load
    checkUrlForProject();
}

function openShareModal() {
    const shareModal = document.getElementById('shareModal');
    const shareUrl = document.getElementById('shareUrl');

    // Generate share URL
    const baseUrl = window.location.origin + window.location.pathname;
    const url = currentProjectId ? `${baseUrl}?project=${currentProjectId}` : baseUrl;
    shareUrl.value = url;

    shareModal.classList.add('active');
}

function closeShareModal() {
    const shareModal = document.getElementById('shareModal');
    shareModal.classList.remove('active');
}

function updateUrlWithProject(projectId) {
    currentProjectId = projectId;
    const baseUrl = window.location.origin + window.location.pathname;
    const newUrl = `${baseUrl}?project=${projectId}`;
    window.history.pushState({ projectId }, '', newUrl);
}

function checkUrlForProject() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('project');

    if (projectId) {
        const project = portfolioData.find(p => p.id === parseInt(projectId));
        if (project) {
            currentProjectId = parseInt(projectId);
            // Small delay to ensure DOM is ready
            setTimeout(() => {
                openVideoModal(project.videoId);
            }, 500);
        }
    }
}

// Expose functions globally
window.addPortfolioItem = addPortfolioItem;
window.extractYouTubeId = extractYouTubeId;
window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
window.openShareModal = openShareModal;
window.closeShareModal = closeShareModal;
