// وظائف JavaScript الرئيسية - محدثة ومحسنة

// متغيرات عامة
let searchContainer = null;
let searchInput = null;
let searchResults = null;
let scrollTopButton = null;

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    setupScrollTopButton();
    addLoadingAnimations();
    // تأكيد عمل الأزرار
    fixButtonsClickability();
});

// تهيئة العناصر
function initializeElements() {
    searchContainer = document.getElementById('inlineSearchContainer');
    searchInput = document.getElementById('inlineSearchInput');
    searchResults = document.getElementById('inlineSearchResults');
    scrollTopButton = document.getElementById('scrollToTop');
}

// إصلاح قابلية النقر على الأزرار
function fixButtonsClickability() {
    // إصلاح أزرار hero
    const heroButtons = document.querySelectorAll('.cta-button');
    heroButtons.forEach(button => {
        // إضافة cursor pointer
        button.style.cursor = 'pointer';
        button.style.pointerEvents = 'all';
        
        // إضافة تأكيد على الأحداث
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href) {
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                } else {
                    // للروابط الخارجية
                    window.location.href = href;
                }
            }
        });
        
        // تأثيرات إضافية
        button.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // إصلاح جميع الروابط
    const allLinks = document.querySelectorAll('a');
    allLinks.forEach(link => {
        link.style.cursor = 'pointer';
        link.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
}

// إعداد مستمعات الأحداث
function setupEventListeners() {
    // زر البحث
    const searchToggle = document.getElementById('searchToggle');
    if (searchToggle) {
        searchToggle.addEventListener('click', toggleSearch);
    }
    
    // البحث المباشر
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeSearch();
            }
        });
    }
    
    // إغلاق البحث عند النقر خارجه
    document.addEventListener('click', function(e) {
        if (searchContainer && 
            searchContainer.style.display === 'block' && 
            !searchContainer.contains(e.target) && 
            !document.getElementById('searchToggle').contains(e.target)) {
            closeSearch();
        }
    });
    
    // التنقل السلس
    setupSmoothScroll();
}

// تبديل عرض البحث
function toggleSearch() {
    if (!searchContainer) return;
    
    if (searchContainer.style.display === 'none' || searchContainer.style.display === '') {
        openSearch();
    } else {
        closeSearch();
    }
}

// فتح البحث
function openSearch() {
    if (!searchContainer || !searchInput) return;
    
    searchContainer.style.display = 'block';
    searchInput.focus();
    
    // إضافة تأثير الظهور
    setTimeout(() => {
        searchContainer.style.opacity = '1';
        searchContainer.style.transform = 'translateY(0)';
    }, 10);
}

// إغلاق البحث
function closeSearch() {
    if (!searchContainer || !searchInput) return;
    
    searchContainer.style.opacity = '0';
    searchContainer.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        searchContainer.style.display = 'none';
        searchInput.value = '';
        if (searchResults) searchResults.innerHTML = '';
    }, 200);
}

// البحث
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    
    if (!searchResults) return;
    
    if (query.length === 0) {
        searchResults.innerHTML = '';
        return;
    }
    
    if (query.length < 2) {
        searchResults.innerHTML = '<div style="padding: 1rem; color: #6b7280;">أدخل أكثر من حرفين للبحث</div>';
        return;
    }
    
    // تأخير البحث لتحسين الأداء
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
        performSearch(query);
    }, 300);
}

// تنفيذ البحث
function performSearch(query) {
    // البحث في المقالات (إذا كانت متوفرة)
    let results = [];
    
    // فحص توفر بيانات المقالات
    if (typeof articles !== 'undefined') {
        results = articles.filter(article => 
            article.title.toLowerCase().includes(query) ||
            article.excerpt.toLowerCase().includes(query)
        );
    }
    
    displaySearchResults(results, query);
}

// عرض نتائج البحث
function displaySearchResults(results, query) {
    if (!searchResults) return;
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div style="padding: 1rem; color: #6b7280; text-align: center;">
                <i class="fas fa-search"></i>
                <p style="margin: 0.5rem 0 0;">لم نجد نتائج للبحث عن "${query}"</p>
                <p style="margin: 0; font-size: 0.875rem;">جرب كلمات مختلفة أو أقل تحديداً</p>
            </div>
        `;
        return;
    }
    
    const resultsHTML = results.slice(0, 5).map(article => `
        <div class="search-result-item" 
             style="padding: 1rem; border-bottom: 1px solid #e5e7eb; cursor: pointer; transition: background 0.2s;" 
             onmouseover="this.style.background='#f8fafc'; this.style.cursor='pointer'" 
             onmouseout="this.style.background='white'"
             onclick="window.location.href='${article.url}'">
            <h4 style="margin: 0 0 0.5rem; color: #1e40af; font-size: 1rem; font-weight: 600; cursor: pointer;">${highlightText(article.title, query)}</h4>
            <p style="margin: 0; color: #6b7280; font-size: 0.875rem; line-height: 1.4;">${highlightText(article.excerpt.substring(0, 120) + '...', query)}</p>
        </div>
    `).join('');
    
    searchResults.innerHTML = `
        <div style="background: white; border-radius: 0.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); margin-top: 0.5rem; max-height: 400px; overflow-y: auto; z-index: 1001; position: relative;">
            ${resultsHTML}
            ${results.length > 5 ? `<div style="padding: 1rem; text-align: center; background: #f8fafc; color: #6b7280; font-size: 0.875rem;">وجدنا ${results.length} نتيجة. اضغط Enter لرؤية جميع النتائج</div>` : ''}
        </div>
    `;
}

// تمييز النص المطابق
function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark style="background: #fbbf24; color: #1f2937; padding: 0.125rem; border-radius: 0.25rem;">$1</mark>');
}

// إعداد التمرير السلس
function setupSmoothScroll() {
    // روابط التنقل السلس
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.style.cursor = 'pointer';
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// إعداد زر العودة للأعلى
function setupScrollTopButton() {
    if (!scrollTopButton) return;
    
    scrollTopButton.style.cursor = 'pointer';
    
    // عرض/إخفاء الزر حسب موقع التمرير
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopButton.classList.add('visible');
        } else {
            scrollTopButton.classList.remove('visible');
        }
    });
    
    // وظيفة العودة للأعلى
    scrollTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// إضافة تأثيرات التحميل
function addLoadingAnimations() {
    // مراقبة العناصر لإضافة تأثيرات التحميل
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // إضافة المراقبة للعناصر
    document.querySelectorAll('.article-card, .section-title, .hero-content').forEach(el => {
        el.classList.add('loading');
        observer.observe(el);
    });
}

// وظائف مساعدة لتحسين تجربة المستخدم
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // إظهار التنبيه
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // إخفاء التنبيه
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// تحسين الأداء - تأخير تحميل الصور
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// تشغيل تحميل الصور المؤجل
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// معالجة الأخطاء
window.addEventListener('error', function(e) {
    console.error('حدث خطأ:', e.error);
    // يمكن إضافة نظام تتبع الأخطاء هنا
});

// تحسين الأداء - تجميع طلبات الشبكة
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// تصدير الوظائف للاستخدام العالمي
window.showToast = showToast;
window.debounce = debounce;
window.fixButtonsClickability = fixButtonsClickability;

// وظيفة موحدة لتوجه الروابط
function navigateToLink(href) {
    if (href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    } else {
        window.location.href = href;
    }
}

window.navigateToLink = navigateToLink;

/* === SEO helper: equalize article cards height (auto-added) === */
function equalizeArticleCards() {
    try {
        const cards = Array.from(document.querySelectorAll('.article-card'));
        if (!cards.length) return;
        // reset
        cards.forEach(c => c.style.minHeight = '');
        // compute max
        let maxH = cards.reduce((m, c) => Math.max(m, c.offsetHeight || c.clientHeight || 0), 0);
        if (maxH > 0) cards.forEach(c => c.style.minHeight = maxH + 'px');
    } catch (e) {
        console.warn('equalizeArticleCards error', e);
    }
}

window.equalizeArticleCards = equalizeArticleCards;

document.addEventListener('DOMContentLoaded', function() {
    // run once after a small delay to allow dynamic content (pagination) to render
    setTimeout(function(){ 
        try { 
            equalizeArticleCards(); 
            fixButtonsClickability(); // إضافة إضافية للتأكد
        } catch(e){} 
    }, 500);
    
    window.addEventListener('resize', function(){ 
        try { 
            equalizeArticleCards(); 
        } catch(e){} 
    });
});