// وظائف مشاركة المقالات - محدثة ومحسنة

// مشاركة عبر فيسبوك
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.querySelector('h1').textContent + ' - رحلة طالب');
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&title=${title}`, '_blank', 'width=600,height=400');
    
    // عرض رسالة تأكيد
    if (typeof showToast !== 'undefined') {
        showToast('تم فتح نافذة مشاركة فيسبوك', 'info');
    }
}

// مشاركة عبر واتساب
function shareOnWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.querySelector('h1').textContent);
    const text = encodeURIComponent(`${title} - رحلة طالب\n\n`);
    
    // فحص الجهاز
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        // فتح تطبيق واتساب على الهواتف
        window.open(`whatsapp://send?text=${text}${url}`, '_blank');
    } else {
        // فتح واتساب ويب على أجهزة الكمبيوتر
        window.open(`https://web.whatsapp.com/send?text=${text}${url}`, '_blank');
    }
    
    // عرض رسالة تأكيد
    if (typeof showToast !== 'undefined') {
        showToast('تم فتح واتساب للمشاركة', 'success');
    }
}

// نسخ رابط المقال
function copyLink() {
    const url = window.location.href;
    
    // فحص دعم clipboard API
    if (navigator.clipboard && window.isSecureContext) {
        // استخدام clipboard API الحديث
        navigator.clipboard.writeText(url).then(() => {
            updateCopyButton(true);
            if (typeof showToast !== 'undefined') {
                showToast('تم نسخ الرابط بنجاح!', 'success');
            }
        }).catch(() => {
            fallbackCopyTextToClipboard(url);
        });
    } else {
        // استخدام الطريقة القديمة
        fallbackCopyTextToClipboard(url);
    }
}

// طريقة نسخ بديلة للمتصفحات القديمة
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    
    // جعل العنصر غير مرئي
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        updateCopyButton(successful);
        if (successful && typeof showToast !== 'undefined') {
            showToast('تم نسخ الرابط بنجاح!', 'success');
        } else if (typeof showToast !== 'undefined') {
            showToast('فشل في نسخ الرابط. حاول نسخه يدوياً', 'error');
        }
    } catch (err) {
        if (typeof showToast !== 'undefined') {
            showToast('فشل في نسخ الرابط. رجاء نسخه يدوياً', 'error');
        }
    }
    
    document.body.removeChild(textArea);
}

// تحديث مظهر زر النسخ
function updateCopyButton(success) {
    const btn = document.getElementById('copyBtn');
    if (!btn) return;
    
    const icon = btn.querySelector('i');
    const originalContent = btn.innerHTML;
    
    if (success) {
        btn.classList.add('copied');
        if (icon) {
            icon.className = 'fas fa-check';
        }
        btn.innerHTML = '<i class="fas fa-check"></i> تم النسخ';
        
        // إعادة الزر لحالته الأصلية بعد ثانيتين
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = '<i class="fas fa-link"></i> نسخ الرابط';
        }, 2000);
    }
}

// مشاركة عبر البريد الإلكتروني
function shareByEmail() {
    const url = window.location.href;
    const title = document.querySelector('h1').textContent;
    const subject = encodeURIComponent(`${title} - رحلة طالب`);
    const body = encodeURIComponent(`أريد مشاركة هذا المقال المفيد معك:\n\n${title}\n\n${url}`);
    
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

// مشاركة عبر تويتر
function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.querySelector('h1').textContent);
    const text = encodeURIComponent(`${title} - رحلة طالب`);
    
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'width=600,height=400');
    
    if (typeof showToast !== 'undefined') {
        showToast('تم فتح نافذة مشاركة تويتر', 'info');
    }
}

// مشاركة عبر LinkedIn
function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.querySelector('h1').textContent);
    
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&title=${title}`, '_blank', 'width=600,height=400');
    
    if (typeof showToast !== 'undefined') {
        showToast('تم فتح نافذة مشاركة LinkedIn', 'info');
    }
}

// مشاركة عامة (استخدام Web Share API إذا كان متاحاً)
function shareGeneral() {
    if (navigator.share) {
        const title = document.querySelector('h1').textContent;
        const url = window.location.href;
        
        navigator.share({
            title: title + ' - رحلة طالب',
            text: 'مقال مفيد حول ' + title,
            url: url,
        })
        .then(() => {
            if (typeof showToast !== 'undefined') {
                showToast('تمت المشاركة بنجاح!', 'success');
            }
        })
        .catch((error) => {
            console.log('خطأ في المشاركة:', error);
        });
    } else {
        // فالباك لنسخ الرابط
        copyLink();
    }
}

// تهيئة أزرار المشاركة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إضافة cursor pointer لجميع أزرار المشاركة
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(button => {
        button.style.cursor = 'pointer';
        button.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // منع السلوك الافتراضي للروابط
    const socialLinks = document.querySelectorAll('.share-btn[href="#"]');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });
});

// تصدير الوظائف للاستخدام العالمي
window.shareOnFacebook = shareOnFacebook;
window.shareOnWhatsApp = shareOnWhatsApp;
window.copyLink = copyLink;
window.shareByEmail = shareByEmail;
window.shareOnTwitter = shareOnTwitter;
window.shareOnLinkedIn = shareOnLinkedIn;
window.shareGeneral = shareGeneral;