// بيانات المقالات - محدثة ومحسنة
const articles = [
    {
        id: 1,
        title: "تجنب الأخطاء الشائعة في منهجية البحث العلمي",
        excerpt: "تعرف على الأخطاء الشائعة التي يقع فيها الباحثون وكيفية تجنبها لضمان جودة بحثك العلمي...",
        image: "https://images.pexels.com/photos/301943/pexels-photo-301943.jpeg",
        date: "10 فبراير 2025",
        readTime: "5 دقائق قراءة",
        url: "articles/article1.html"
    },
    {
        id: 2,
        title: "كيفية توثيق المراجع باستخدام نظام APA أو MLA",
        excerpt: "دليل شامل لتوثيق المراجع الأكاديمية بطريقة صحيحة باستخدام أشهر أنظمة التوثيق العالمية...",
        image: "https://images.pexels.com/photos/68562/pexels-photo-68562.jpeg",
        date: "10 فبراير 2025",
        readTime: "7 دقائق قراءة",
        url: "articles/article2.html"
    },
    {
        id: 3,
        title: "نصائح لكتابة الإطار المفاهيمي والإجرائي في البحث",
        excerpt: "تعلم كيفية بناء إطار مفاهيمي قوي وإطار إجرائي واضح لبحثك العلمي بخطوات عملية...",
        image: "https://images.pexels.com/photos/4295845/pexels-photo-4295845.jpeg",
        date: "10 فبراير 2025",
        readTime: "6 دقائق قراءة",
        url: "articles/article3.html"
    },
    {
        id: 4,
        title: "كيفية كتابة الإطار النظري لمذكرة البحث",
        excerpt: "دليل تفصيلي لكتابة الإطار النظري لمذكرتك البحثية مع أمثلة عملية ونصائح مهمة...",
        image: "https://images.pexels.com/photos/289738/pexels-photo-289738.jpeg",
        date: "10 فبراير 2025",
        readTime: "8 دقائق قراءة",
        url: "articles/article4.html"
    },
    {
        id: 5,
        title: "استراتيجيات البحث في قواعد البيانات العلمية",
        excerpt: "دليل شامل لاستخدام قواعد البيانات العلمية وتحسين نتائج البحث الأكاديمي...",
        image: "https://images.pexels.com/photos/768474/pexels-photo-768474.jpeg",
        date: "10 فبراير 2025",
        readTime: "10 دقائق قراءة",
        url: "articles/article5.html"
    },
    {
        id: 6,
        title: "تحليل البيانات في مذكرة البحث باستخدام برنامج SPSS",
        excerpt: "دليل شامل لاستخدام برنامج SPSS في تحليل البيانات الإحصائية لمذكرة البحث بطريقة علمية دقيقة...",
        image: "https://images.pexels.com/photos/1083633/pexels-photo-1083633.jpeg",
        date: "11 فبراير 2025",
        readTime: "10 دقائق قراءة",
        url: "articles/article6.html"
    },
    {
        id: 7,
        title: "أفضل أدوات جمع البيانات لنجاح البحث العلمي",
        excerpt: "تعرف على أهم الأدوات والتقنيات المستخدمة في جمع البيانات للبحث العلمي وكيفية اختيار الأنسب لبحثك...",
        image: "https://images.pexels.com/photos/1595822/pexels-photo-1595822.jpeg",
        date: "11 فبراير 2025",
        readTime: "8 دقائق قراءة",
        url: "articles/article7.html"
    },
    {
        id: 8,
        title: "دليلك المنهجي لتصميم استبيان بحثي ناجح في الجزائر",
        excerpt: "خطوات عملية لتصميم استبيان بحثي فعال يناسب البيئة الجزائرية مع نصائح مهمة لضمان جودة البيانات...",
        image: "https://images.pexels.com/photos/545057/pexels-photo-545057.jpeg",
        date: "12 فبراير 2025",
        readTime: "9 دقائق قراءة",
        url: "articles/article8.html"
    },
    {
        id: 9,
        title: "المنهج الكمي والمنهج النوعي في البحث العلمي",
        excerpt: "مقارنة شاملة بين المنهجين الكمي والنوعي في البحث العلمي وكيفية اختيار الأنسب لدراستك...",
        image: "https://images.pexels.com/photos/3893072/pexels-photo-3893072.jpeg",
        date: "12 فبراير 2025",
        readTime: "7 دقائق قراءة",
        url: "articles/article9.html"
    },
    {
        id: 10,
        title: "المنهجية العلمية: اختيار المنهج البحثي الأمثل",
        excerpt: "دليل شامل لاختيار المنهجية البحثية المناسبة لموضوع بحثك مع أمثلة تطبيقية من الواقع الأكاديمي...",
        image: "https://images.pexels.com/photos/7101/wood-coffee-iphone-notebook.jpg",
        date: "13 فبراير 2025",
        readTime: "11 دقائق قراءة",
        url: "articles/article10.html"
    }
];

// متغيرات Pagination
let currentPage = 1;
const articlesPerPage = 12;
let filteredArticles = [...articles];

// عرض المقالات
function displayArticles(articlesToShow, page = 1) {
    const startIndex = (page - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const currentArticles = articlesToShow.slice(startIndex, endIndex);
    
    const articlesGrid = document.getElementById('articlesGrid');
    if (!articlesGrid) return;
    
    articlesGrid.innerHTML = currentArticles.map(article => `
        <article class="article-card fade-in-up">
            <div class="article-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
            </div>
            <div class="article-content">
                <h3><a href="${article.url}" style="cursor: pointer;">${article.title}</a></h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <div class="article-meta">
                    <span class="date"><i class="far fa-calendar"></i> ${article.date}</span>
                    <span class="read-time"><i class="far fa-clock"></i> ${article.readTime}</span>
                </div>
                <a href="${article.url}" class="read-more" style="cursor: pointer;">اقرأ المزيد <i class="fas fa-arrow-left"></i></a>
            </div>
        </article>
    `).join('');
    
    // إضافة cursor pointer لجميع الروابط
    setTimeout(() => {
        const links = articlesGrid.querySelectorAll('a');
        links.forEach(link => {
            link.style.cursor = 'pointer';
            link.addEventListener('mouseenter', function() {
                this.style.cursor = 'pointer';
            });
        });
    }, 100);
    
    // تحديث معلومات Pagination
    updatePaginationInfo(articlesToShow, page);
}

// تحديث معلومات Pagination
function updatePaginationInfo(articlesToShow, page) {
    const totalArticles = articlesToShow.length;
    const startIndex = (page - 1) * articlesPerPage + 1;
    const endIndex = Math.min(page * articlesPerPage, totalArticles);
    
    const currentRange = document.getElementById('currentRange');
    const totalArticlesSpan = document.getElementById('totalArticles');
    
    if (currentRange) currentRange.textContent = `${startIndex}-${endIndex}`;
    if (totalArticlesSpan) totalArticlesSpan.textContent = totalArticles;
}

// إنشاء أزرار Pagination
function createPagination(articlesToShow) {
    const totalPages = Math.ceil(articlesToShow.length / articlesPerPage);
    const paginationContainer = document.getElementById('pagination');
    
    if (!paginationContainer || totalPages <= 1) {
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // زر السابق
    paginationHTML += `
        <button class="pagination-btn nav-btn prev" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''} style="cursor: ${currentPage === 1 ? 'not-allowed' : 'pointer'};">
            <i class="fas fa-chevron-right"></i> السابق
        </button>
    `;
    
    // أرقام الصفحات
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);
    
    if (startPage > 1) {
        paginationHTML += `<button class="pagination-btn" onclick="changePage(1)" style="cursor: pointer;">1</button>`;
        if (startPage > 2) {
            paginationHTML += `<button class="pagination-btn" disabled style="cursor: not-allowed;">...</button>`;
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})" style="cursor: pointer;">
                ${i}
            </button>
        `;
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<button class="pagination-btn" disabled style="cursor: not-allowed;">...</button>`;
        }
        paginationHTML += `<button class="pagination-btn" onclick="changePage(${totalPages})" style="cursor: pointer;">${totalPages}</button>`;
    }
    
    // زر التالي
    paginationHTML += `
        <button class="pagination-btn nav-btn next" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''} style="cursor: ${currentPage === totalPages ? 'not-allowed' : 'pointer'};">
            التالي <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    paginationContainer.innerHTML = paginationHTML;
    
    // إضافة تأكيد cursor للأزرار
    setTimeout(() => {
        const buttons = paginationContainer.querySelectorAll('button:not([disabled])');
        buttons.forEach(button => {
            button.style.cursor = 'pointer';
            button.addEventListener('mouseenter', function() {
                if (!this.disabled) this.style.cursor = 'pointer';
            });
        });
    }, 50);
}

// تغيير الصفحة
function changePage(newPage) {
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    
    if (newPage < 1 || newPage > totalPages) return;
    
    currentPage = newPage;
    displayArticles(filteredArticles, currentPage);
    if (window.equalizeArticleCards) window.equalizeArticleCards();
    createPagination(filteredArticles);
    
    // التمرير إلى قسم المقالات
    const articlesSection = document.getElementById('articles');
    if (articlesSection) {
        articlesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// البحث في المقالات
function searchArticles(query) {
    if (!query.trim()) {
        filteredArticles = [...articles];
    } else {
        const searchTerm = query.toLowerCase();
        filteredArticles = articles.filter(article => 
            article.title.toLowerCase().includes(searchTerm) ||
            article.excerpt.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1;
    displayArticles(filteredArticles, currentPage);
    if (window.equalizeArticleCards) window.equalizeArticleCards();
    createPagination(filteredArticles);
}

// تهيئة الصفحة
function initializePage() {
    // عرض المقالات الأولية
    displayArticles(filteredArticles, currentPage);
    if (window.equalizeArticleCards) window.equalizeArticleCards();
    createPagination(filteredArticles);
    
    // إعداد البحث
    const searchInput = document.getElementById('inlineSearchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchArticles(this.value);
            }, 300);
        });
    }
    
    // تأكيد cursor للروابط
    setTimeout(() => {
        const allLinks = document.querySelectorAll('a');
        allLinks.forEach(link => {
            link.style.cursor = 'pointer';
            link.addEventListener('mouseenter', function() {
                this.style.cursor = 'pointer';
            });
        });
    }, 500);
}

// تصدير للاستخدام العالمي
window.changePage = changePage;
window.searchArticles = searchArticles;
window.articles = articles; // إضافة للاستخدام في البحث

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة نظام Pagination إذا كنا في الصفحة الرئيسية
    if (document.getElementById('articlesGrid')) {
        initializePage();
    }
});
