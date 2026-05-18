// بيانات وهمية - مؤثرين من جميع الدول العربية بدون سعر
let influencersData = [
    { id: 1, name: "سارة العلي", followers: 12500, category: "جمال", city: "السعودية", rating: 4.8, image: "", completedCampaigns: 5, wallet: 250, badges: ["مؤثر موثوق"], nickname: "سارة بيوتي", facebook: "https://facebook.com/sara", instagram: "https://instagram.com/sara", snapchat: "https://snapchat.com/add/sara", tiktok: "https://tiktok.com/@sara", youtube: "https://youtube.com/@sara", country: "السعودية", verified: true, ratings: [] },
    { id: 2, name: "نورة السديري", followers: 25000, category: "موضة", city: "السعودية", rating: 4.9, image: "", completedCampaigns: 12, wallet: 1200, badges: ["مؤثر موثوق", "أفضل مؤثر"], nickname: "نورة فاشن", facebook: "", instagram: "https://instagram.com/noura", snapchat: "", tiktok: "https://tiktok.com/@noura", youtube: "", country: "السعودية", verified: true, ratings: [] },
    { id: 3, name: "أحمد النجار", followers: 8500, category: "طعام", city: "مصر", rating: 4.5, image: "", completedCampaigns: 3, wallet: 120, badges: [], nickname: "الشيف أحمد", facebook: "https://facebook.com/ahmed", instagram: "https://instagram.com/ahmed", snapchat: "", tiktok: "", youtube: "https://youtube.com/@ahmed", country: "مصر", verified: false, ratings: [] },
    { id: 4, name: "منى سالم", followers: 18000, category: "جمال", city: "مصر", rating: 4.7, image: "", completedCampaigns: 7, wallet: 550, badges: ["مؤثر موثوق"], nickname: "", facebook: "", instagram: "https://instagram.com/mona", snapchat: "https://snapchat.com/add/mona", tiktok: "https://tiktok.com/@mona", youtube: "", country: "مصر", verified: false, ratings: [] },
    { id: 5, name: "نور الشامسي", followers: 20000, category: "موضة", city: "الإمارات", rating: 4.9, image: "", completedCampaigns: 10, wallet: 750, badges: ["مؤثر موثوق", "أفضل مؤثر"], nickname: "نور ستايل", facebook: "https://facebook.com/noor", instagram: "https://instagram.com/noor", snapchat: "", tiktok: "https://tiktok.com/@noor", youtube: "https://youtube.com/@noor", country: "الإمارات", verified: true, ratings: [] },
    { id: 6, name: "عبدالله النعيمي", followers: 15000, category: "تقنية", city: "الإمارات", rating: 4.6, image: "", completedCampaigns: 6, wallet: 400, badges: [], nickname: "عبدالله تك", facebook: "", instagram: "https://instagram.com/abdullah", snapchat: "", tiktok: "", youtube: "https://youtube.com/@abdullah", country: "الإمارات", verified: false, ratings: [] },
    { id: 7, name: "رنا الخطيب", followers: 35000, category: "طعام", city: "الأردن", rating: 4.7, image: "", completedCampaigns: 8, wallet: 450, badges: ["مؤثر موثوق"], nickname: "رنا كيتشن", facebook: "https://facebook.com/rana", instagram: "https://instagram.com/rana", snapchat: "https://snapchat.com/add/rana", tiktok: "https://tiktok.com/@rana", youtube: "", country: "الأردن", verified: true, ratings: [] },
    { id: 8, name: "محمد العابد", followers: 12000, category: "رياضة", city: "الأردن", rating: 4.4, image: "", completedCampaigns: 4, wallet: 200, badges: [], nickname: "", facebook: "https://facebook.com/mohammad", instagram: "https://instagram.com/mohammad", snapchat: "", tiktok: "https://tiktok.com/@mohammad", youtube: "https://youtube.com/@mohammad", country: "الأردن", verified: false, ratings: [] },
    { id: 9, name: "هدى الصباح", followers: 22000, category: "جمال", city: "الكويت", rating: 4.8, image: "", completedCampaigns: 9, wallet: 680, badges: ["مؤثر موثوق"], nickname: "هدى بيوتي", facebook: "", instagram: "https://instagram.com/huda", snapchat: "", tiktok: "", youtube: "https://youtube.com/@huda", country: "الكويت", verified: false, ratings: [] },
    { id: 10, name: "خالد القحطاني", followers: 9500, category: "سفر", city: "قطر", rating: 4.5, image: "", completedCampaigns: 5, wallet: 300, badges: [], nickname: "خالد الرحال", facebook: "https://facebook.com/khalid", instagram: "https://instagram.com/khalid", snapchat: "https://snapchat.com/add/khalid", tiktok: "https://tiktok.com/@khalid", youtube: "https://youtube.com/@khalid", country: "قطر", verified: false, ratings: [] }
];

let merchants = JSON.parse(localStorage.getItem('merchants')) || [];
let campaigns = JSON.parse(localStorage.getItem('campaigns')) || [];
let offers = JSON.parse(localStorage.getItem('offers')) || [];
let influencers = JSON.parse(localStorage.getItem('influencers')) || [];
let portfolios = JSON.parse(localStorage.getItem('portfolios')) || {};
let messages = JSON.parse(localStorage.getItem('messages')) || {};
let currentMerchant = JSON.parse(localStorage.getItem('currentMerchant')) || null;
let currentInfluencer = JSON.parse(localStorage.getItem('currentInfluencer')) || null;
let selectedInfluencer = null;
let currentOfferId = null;
let currentChatWith = null;
let merchantChart = null;
let influencerChart = null;
let currentOfferFilter = 'all';
let currentRatingOfferId = null;
let currentRatingValue = 5;
let currentPortfolioFilter = 'all';
let portfolioItems = JSON.parse(localStorage.getItem('portfolioItems')) || {};

if (influencers.length === 0) { influencers = influencersData; localStorage.setItem('influencers', JSON.stringify(influencers)); }

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i><span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

function sendNotification(title, message) {
    if (!window.Notification) return;
    if (Notification.permission === 'granted') {
        new Notification(title, { body: message, icon: 'lo3.png' });
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission();
    }
    showToast(message, 'info');
}

function updateURL(page) {
    let hash = '';
    switch(page) {
        case 'home': hash = '#home'; break;
        case 'influencers': hash = '#influencers'; break;
        case 'about': hash = '#about'; break;
        case 'contact': hash = '#contact'; break;
        case 'login': hash = '#login'; break;
        case 'merchantRegister': hash = '#merchantRegister'; break;
        case 'influencerRegister': hash = '#influencerRegister'; break;
        case 'merchantDashboard': hash = '#merchantDashboard'; break;
        case 'merchantEdit': hash = '#merchantEdit'; break;
        case 'influencerDashboard': hash = '#influencerDashboard'; break;
        case 'influencerEdit': hash = '#influencerEdit'; break;
        case 'chat': hash = '#chat'; break;
        case 'payment': hash = '#payment'; break;
        case 'contract': hash = '#contract'; break;
        default: hash = '#home';
    }
    history.pushState(null, '', hash);
}

window.showPage = function(page) {
    const pages = ['home', 'influencers', 'about', 'contact', 'login', 'merchantRegister', 'influencerRegister', 'merchantDashboard', 'merchantEdit', 'influencerDashboard', 'influencerDetail', 'uploadContent', 'rating', 'chat', 'influencerEdit', 'payment', 'contract'];
    pages.forEach(p => { const el = document.getElementById(`page${p.charAt(0).toUpperCase() + p.slice(1)}`); if (el) el.classList.add('hidden'); });
    const el = document.getElementById(`page${page.charAt(0).toUpperCase() + page.slice(1)}`);
    if (el) el.classList.remove('hidden');
    if (page === 'home') loadHomeInfluencers();
    if (page === 'influencers') loadAllInfluencers();
    if (page === 'merchantDashboard') { loadMerchantDashboard(); updateMerchantChart(); }
    if (page === 'influencerDashboard') { loadInfluencerDashboard(); updateInfluencerChart(); }
    if (page === 'chat') loadChatUsers();
    updateNavButtons();
    updateURL(page);
    document.getElementById('mainNav')?.classList.remove('active');
};

function updateNavButtons() {
    const isMerchant = currentMerchant !== null;
    const isInfluencer = currentInfluencer !== null;
    document.getElementById('merchantLink')?.classList.toggle('hidden', !isMerchant);
    document.getElementById('influencerLink')?.classList.toggle('hidden', !isInfluencer);
    document.getElementById('chatLink')?.classList.toggle('hidden', !(isMerchant || isInfluencer));
    document.getElementById('logoutLink')?.classList.toggle('hidden', !(isMerchant || isInfluencer));
    document.getElementById('loginLink')?.classList.toggle('hidden', isMerchant || isInfluencer);
}

window.toggleMobileMenu = function() { document.getElementById('mainNav')?.classList.toggle('active'); };

function loadHomeInfluencers() { 
    const container = document.getElementById('homeInfluencers');
    if(container) container.innerHTML = renderCards(influencers.slice(0, 6)); 
}

function loadAllInfluencers() { 
    const container = document.getElementById('allInfluencersList');
    if(container) container.innerHTML = renderCards(influencers); 
}

window.filterInfluencers = function() {
    const category = document.getElementById('filterCategory').value;
    const city = document.getElementById('filterCity').value;
    let filtered = influencers.filter(i => (category === 'all' || i.category === category) && (city === 'all' || i.city === city));
    const container = document.getElementById('allInfluencersList');
    if(container) container.innerHTML = renderCards(filtered);
};

function renderCards(list) {
    if (!list.length) return '<div class="info-box glass-card">لا يوجد مؤثرون</div>';
    return list.map(inf => {
        const fullStars = Math.floor(inf.rating);
        const halfStar = inf.rating % 1 >= 0.5;
        let starsHtml = '';
        for (let i = 0; i < fullStars; i++) starsHtml += '<i class="fas fa-star"></i>';
        if (halfStar) starsHtml += '<i class="fas fa-star-half-alt"></i>';
        while (starsHtml.split('i class=').length - 1 < 5) starsHtml += '<i class="far fa-star"></i>';
        
        return `
            <div class="influencer-card-modern" onclick="showInfluencerDetail(${inf.id})">
                <img src="${inf.image || 'https://placehold.co/400x300/0a1a2e/white?text=مؤثر+جو'}" alt="${inf.name}">
                <div class="influencer-badge"><i class="fas fa-check-circle"></i> ${inf.completedCampaigns || 0} حملة</div>
                <div class="info">
                    <h3>${inf.name} ${inf.verified ? '<span class="verified-badge"><i class="fas fa-check-circle"></i> موثق</span>' : ''}</h3>
                    <div class="category"><i class="fas fa-tag"></i> ${inf.category}</div>
                    <div class="influencer-stats-modern">
                        <span><i class="fas fa-users"></i> ${inf.followers.toLocaleString()}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${inf.city}</span>
                    </div>
                    <div class="influencer-rating-modern">
                        ${starsHtml}
                        <span style="margin-right:5px;">(${inf.rating})</span>
                    </div>
                    <div class="influencer-divider"></div>
                    <button onclick="event.stopPropagation(); showInfluencerDetail(${inf.id})"><i class="fas fa-paper-plane"></i> إرسال عرض</button>
                </div>
            </div>
        `;
    }).join('');
}

// ===== 🎨 عرض تفاصيل المؤثر مع نموذج عرض مفصل - تصميم عصري بأيقونات احترافية =====
window.showInfluencerDetail = function(id) {
    selectedInfluencer = influencers.find(i => i.id === id);
    if (!selectedInfluencer) {
        showToast('المؤثر غير موجود', 'error');
        return;
    }
    
    const fullStars = Math.floor(selectedInfluencer.rating || 0);
    const halfStar = (selectedInfluencer.rating || 0) % 1 >= 0.5;
    let starsHtml = '';
    for (let i = 0; i < fullStars; i++) starsHtml += '<i class="fas fa-star" style="color:#f59e0b;"></i>';
    if (halfStar) starsHtml += '<i class="fas fa-star-half-alt" style="color:#f59e0b;"></i>';
    
    const inputStyle = 'width:100%;padding:14px;border:1px solid #e2e8f0;border-radius:14px;font-family:Tajawal;font-size:14px;transition:all 0.3s;background:white;';
    const focusStyle = 'onfocus="this.style.borderColor=\'#d4af37\';this.style.boxShadow=\'0 0 0 3px rgba(212,175,55,0.1)\'" onblur="this.style.borderColor=\'#e2e8f0\';this.style.boxShadow=\'none\'"';
    const labelStyle = 'display:block;margin-bottom:8px;font-weight:600;color:#0a1a2e;font-size:13px;';
    const iconCircle = (icon) => `<span style="width:36px;height:36px;background:rgba(212,175,55,0.1);border-radius:10px;display:inline-flex;align-items:center;justify-content:center;margin-left:8px;border:1px solid rgba(212,175,55,0.2);"><i class="${icon}" style="color:#d4af37;font-size:15px;"></i></span>`;
    
    document.getElementById('detailContent').innerHTML = `
        <div style="text-align:center;margin-bottom:30px;">
            <img src="${selectedInfluencer.image || 'https://placehold.co/150x150/0a1a2e/white?text=مؤثر+جو'}" 
                 alt="${selectedInfluencer.name}" 
                 style="width:110px;height:110px;border-radius:50%;object-fit:cover;border:3px solid #d4af37;margin-bottom:12px;box-shadow:0 5px 20px rgba(212,175,55,0.2);">
            <h2 style="font-size:20px;color:#0a1a2e;margin-bottom:4px;">
                ${selectedInfluencer.name}
                ${selectedInfluencer.verified ? '<span style="display:inline-block;background:#3498db;color:white;padding:2px 7px;border-radius:10px;font-size:9px;margin-right:4px;"><i class="fas fa-check-circle"></i> موثق</span>' : ''}
            </h2>
            <p style="color:#d4af37;font-size:13px;margin-bottom:6px;"><i class="fas fa-folder-open" style="margin-left:5px;"></i> ${selectedInfluencer.category}</p>
            <div style="display:flex;justify-content:center;gap:15px;flex-wrap:wrap;font-size:12px;color:#64748b;">
                <span><i class="fas fa-users" style="color:#d4af37;margin-left:4px;"></i> ${(selectedInfluencer.followers || 0).toLocaleString()} متابع</span>
                <span><i class="fas fa-map-marker-alt" style="color:#d4af37;margin-left:4px;"></i> ${selectedInfluencer.city || selectedInfluencer.country}</span>
                <span><i class="fas fa-star" style="color:#f59e0b;margin-left:4px;"></i> ${selectedInfluencer.rating || 'جديد'} ${starsHtml}</span>
                <span><i class="fas fa-trophy" style="color:#d4af37;margin-left:4px;"></i> ${selectedInfluencer.completedCampaigns || 0} حملة</span>
            </div>
        </div>

        <div style="background:white;border:1px solid #eef2ff;border-radius:20px;padding:30px;">
            <h3 style="display:flex;align-items:center;gap:12px;margin-bottom:25px;color:#0a1a2e;font-size:18px;">
                <span style="width:42px;height:42px;background:linear-gradient(135deg,#d4af37,#b8942e);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(212,175,55,0.3);">
                    <i class="fas fa-paper-plane" style="color:#0a1a2e;font-size:16px;"></i>
                </span>
                إرسال عرض تعاون إلى ${selectedInfluencer.name}
            </h3>
            
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:15px;">
                <div>
                    <label style="${labelStyle}">${iconCircle('fas fa-coins')} المبلغ (دينار) *</label>
                    <input type="number" id="offerBudget" placeholder="مثال: 500" min="10" required style="${inputStyle}" ${focusStyle}>
                </div>
                <div>
                    <label style="${labelStyle}">${iconCircle('fas fa-calendar-alt')} المدة (أيام) *</label>
                    <input type="number" id="offerDays" placeholder="مثال: 7" min="1" required style="${inputStyle}" ${focusStyle}>
                </div>
            </div>
            
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:15px;">
                <div>
                    <label style="${labelStyle}">${iconCircle('fas fa-video')} نوع المحتوى المطلوب *</label>
                    <select id="offerContentType" required style="${inputStyle}" ${focusStyle}>
                        <option value="">اختر نوع المحتوى</option>
                        <option value="إعلان"><i class="fas fa-bullhorn"></i> إعلان</option>
                        <option value="فيديو"><i class="fas fa-video"></i> فيديو</option>
                        <option value="صورة"><i class="fas fa-image"></i> صورة</option>
                        <option value="ريلز"><i class="fas fa-mobile-alt"></i> ريلز</option>
                        <option value="ستوري"><i class="fas fa-book-open"></i> ستوري</option>
                        <option value="مراجعة"><i class="fas fa-star"></i> مراجعة</option>
                        <option value="بث مباشر"><i class="fas fa-broadcast-tower"></i> بث مباشر</option>
                        <option value="منشور"><i class="fas fa-clipboard-list"></i> منشور</option>
                    </select>
                </div>
                <div>
                    <label style="${labelStyle}">${iconCircle('fas fa-mobile-alt')} المنصة المطلوبة *</label>
                    <select id="offerPlatform" required style="${inputStyle}" ${focusStyle}>
                        <option value="">اختر المنصة</option>
                        <option value="انستغرام"><i class="fab fa-instagram"></i> انستغرام</option>
                        <option value="تيك توك"><i class="fab fa-tiktok"></i> تيك توك</option>
                        <option value="يوتيوب"><i class="fab fa-youtube"></i> يوتيوب</option>
                        <option value="سناب شات"><i class="fab fa-snapchat"></i> سناب شات</option>
                        <option value="فيسبوك"><i class="fab fa-facebook"></i> فيسبوك</option>
                        <option value="تويتر"><i class="fab fa-twitter"></i> تويتر (X)</option>
                        <option value="جميع المنصات"><i class="fas fa-globe"></i> جميع المنصات</option>
                    </select>
                </div>
            </div>
            
            <div style="margin-bottom:15px;">
                <label style="${labelStyle}">${iconCircle('fas fa-link')} رابط المنتج أو المتجر</label>
                <input type="url" id="offerProductLink" placeholder="https://... (اختياري)" style="${inputStyle}" ${focusStyle}>
            </div>
            
            <div style="margin-bottom:20px;">
                <label style="${labelStyle}">${iconCircle('fas fa-clipboard-list')} تفاصيل العرض *</label>
                <textarea id="offerDetails" rows="4" placeholder="اكتب تفاصيل العرض والحملة المطلوبة..." required style="${inputStyle}resize:vertical;min-height:100px;" ${focusStyle}></textarea>
            </div>
            
            <button onclick="submitNewOffer()" 
                    style="width:100%;padding:16px;background:linear-gradient(135deg,#d4af37,#b8942e);color:#0a1a2e;border:none;border-radius:50px;font-weight:700;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;font-family:'Tajawal';transition:all 0.3s;box-shadow:0 4px 15px rgba(212,175,55,0.3);"
                    onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 8px 25px rgba(212,175,55,0.4)';"
                    onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 4px 15px rgba(212,175,55,0.3)';">
                <i class="fas fa-paper-plane"></i> إرسال العرض
            </button>
        </div>
    `;
    
    showPage('influencerDetail');
};

// ===== دالة إرسال العرض الجديدة =====
window.submitNewOffer = function() {
    if (!currentMerchant) { 
        showToast('يجب تسجيل الدخول كتاجر أولاً', 'error'); 
        showPage('login'); 
        return; 
    }
    if (!selectedInfluencer) { 
        showToast('يرجى اختيار مؤثر أولاً', 'error'); 
        return; 
    }
    
    const budget = document.getElementById('offerBudget')?.value;
    const days = document.getElementById('offerDays')?.value;
    const contentType = document.getElementById('offerContentType')?.value;
    const platform = document.getElementById('offerPlatform')?.value;
    const productLink = document.getElementById('offerProductLink')?.value;
    const details = document.getElementById('offerDetails')?.value;
    
    if (!budget || !days || !contentType || !platform || !details) {
        showToast('يرجى تعبئة جميع الحقول المطلوبة', 'error');
        return;
    }
    
    const offer = { 
        id: Date.now(), 
        merchantId: currentMerchant.id, 
        merchantName: currentMerchant.name, 
        influencerId: selectedInfluencer.id, 
        influencerName: selectedInfluencer.name, 
        budget: parseInt(budget), 
        days: days, 
        contentType: contentType,
        platform: platform,
        productLink: productLink || '',
        details: details, 
        status: 'pending', 
        createdAt: new Date().toISOString(), 
        expiryDate: new Date(Date.now() + parseInt(days) * 24 * 60 * 60 * 1000).toISOString() 
    };
    
    offers.push(offer);
    localStorage.setItem('offers', JSON.stringify(offers));
    sendNotification(`عرض جديد من ${currentMerchant.name}`, `قيمة العرض ${offer.budget} دينار`);
    showToast(`<i class="fas fa-check-circle"></i> تم إرسال العرض إلى ${selectedInfluencer.name} بنجاح!`, 'success');
    showPage('merchantDashboard');
    loadMerchantDashboard();
};

// ===== دوال التنقل بين خطوات تسجيل التاجر =====
window.nextStepM = function(stepNumber) {
    document.querySelectorAll('#registerForm .form-step').forEach(s => s.classList.remove('active'));
    const targetStep = document.querySelector(`#registerForm .form-step[data-step="${stepNumber}"]`);
    if (targetStep) targetStep.classList.add('active');
    updateProgressBarM(stepNumber);
    if (stepNumber === 5) fillReviewDataM();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.prevStepM = function(stepNumber) { nextStepM(stepNumber); };

function updateProgressBarM(currentStep) {
    const container = document.getElementById('pageMerchantRegister');
    if (!container) return;
    const items = container.querySelectorAll('.step-progress-item');
    const lines = container.querySelectorAll('.step-progress-line');
    items.forEach((item, index) => {
        const step = index + 1;
        item.classList.remove('active', 'completed');
        if (step < currentStep) item.classList.add('completed');
        if (step === currentStep) item.classList.add('active');
    });
    lines.forEach((line, index) => {
        if (index + 1 < currentStep) line.classList.add('completed');
        else line.classList.remove('completed');
    });
}

function fillReviewDataM() {
    const reviewBox = document.getElementById('reviewData');
    if (!reviewBox) return;
    const interests = [];
    document.querySelectorAll('#interestsGrid input[type="checkbox"]:checked').forEach(cb => interests.push(cb.value));
    const platforms = [];
    document.querySelectorAll('#pageMerchantRegister .interests-grid input[type="checkbox"]:checked').forEach(cb => {
        if (['Instagram', 'TikTok', 'YouTube', 'Snapchat'].includes(cb.value)) platforms.push(cb.value);
    });
    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentValue = paymentRadio ? paymentRadio.value : '';
    const paymentLabels = { 'credit_card': '<i class="fas fa-credit-card"></i> بطاقة ائتمان', 'bank_transfer': '<i class="fas fa-university"></i> تحويل بنكي', 'wallet': '<i class="fas fa-wallet"></i> محفظة إلكترونية', 'cash': '<i class="fas fa-money-bill-wave"></i> كاش' };
    const data = [
        { icon: 'fa-user', label: 'الاسم', value: document.getElementById('regName')?.value || '-' },
        { icon: 'fa-envelope', label: 'البريد', value: document.getElementById('regEmail')?.value || '-' },
        { icon: 'fa-phone-alt', label: 'الهاتف', value: document.getElementById('regPhone')?.value || '-' },
        { icon: 'fa-store', label: 'المشروع', value: document.getElementById('regProject')?.value || '-' },
        { icon: 'fa-tag', label: 'النوع', value: document.getElementById('regType')?.value || '-' },
        { icon: 'fa-flag', label: 'البلد', value: document.getElementById('regCountry')?.value || '-' },
        { icon: 'fa-globe', label: 'الموقع', value: document.getElementById('regWebsite')?.value || 'غير مضاف' },
        { icon: 'fa-users', label: 'الفئة العمرية', value: document.getElementById('regAgeGroup')?.value || '-' },
        { icon: 'fa-hashtag', label: 'الاهتمامات', value: interests.length ? interests.join('، ') : 'غير محدد' },
        { icon: 'fa-share-alt', label: 'المنصات', value: platforms.length ? platforms.join('، ') : 'غير محدد' },
        { icon: 'fa-coins', label: 'الميزانية', value: document.getElementById('regBudget')?.value || '-' },
        { icon: 'fa-wallet', label: 'طريقة الدفع', value: paymentLabels[paymentValue] || '-' },
    ];
    reviewBox.innerHTML = data.map(d => `<div class="review-item"><span class="review-label"><i class="fas ${d.icon}"></i> ${d.label}</span><span class="review-value">${d.value}</span></div>`).join('');
}

// ===== دوال التنقل بين خطوات تسجيل المؤثر =====
window.nextStepI = function(stepNumber) {
    const container = document.getElementById('pageInfluencerRegister');
    if (!container) return;
    container.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    const targetStep = container.querySelector(`.form-step[data-step="${stepNumber}"]`);
    if (targetStep) targetStep.classList.add('active');
    updateProgressBarI(stepNumber);
    if (stepNumber === 5) fillReviewDataI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.prevStepI = function(stepNumber) { nextStepI(stepNumber); };

function updateProgressBarI(currentStep) {
    const container = document.getElementById('pageInfluencerRegister');
    if (!container) return;
    const items = container.querySelectorAll('.step-progress-item');
    const lines = container.querySelectorAll('.step-progress-line');
    items.forEach((item, index) => {
        const step = index + 1;
        item.classList.remove('active', 'completed');
        if (step < currentStep) item.classList.add('completed');
        if (step === currentStep) item.classList.add('active');
    });
    lines.forEach((line, index) => {
        if (index + 1 < currentStep) line.classList.add('completed');
        else line.classList.remove('completed');
    });
}

function fillReviewDataI() {
    const reviewBox = document.getElementById('infReviewData');
    if (!reviewBox) return;
    const data = [
        { icon: 'fa-user', label: 'الاسم', value: document.getElementById('infName')?.value || '-' },
        { icon: 'fa-user-tag', label: 'الاسم المستعار', value: document.getElementById('infNickname')?.value || 'غير مضاف' },
        { icon: 'fa-tag', label: 'التخصص', value: document.getElementById('infCategory')?.value || '-' },
        { icon: 'fa-flag', label: 'البلد', value: document.getElementById('infCountry')?.value || '-' },
        { icon: 'fa-chart-line', label: 'المتابعين', value: document.getElementById('infFollowers')?.value || '-' },
        { icon: 'fab fa-facebook', label: 'فيسبوك', value: document.getElementById('infFacebook')?.value || 'غير مضاف' },
        { icon: 'fab fa-instagram', label: 'إنستغرام', value: document.getElementById('infInstagram')?.value || 'غير مضاف' },
        { icon: 'fab fa-snapchat', label: 'سناب شات', value: document.getElementById('infSnapchat')?.value || 'غير مضاف' },
        { icon: 'fab fa-tiktok', label: 'تيك توك', value: document.getElementById('infTiktok')?.value || 'غير مضاف' },
        { icon: 'fab fa-youtube', label: 'يوتيوب', value: document.getElementById('infYoutube')?.value || 'غير مضاف' },
        { icon: 'fa-info-circle', label: 'النبذة', value: document.getElementById('infBio')?.value || '-' },
        { icon: 'fa-envelope', label: 'البريد', value: document.getElementById('infEmail')?.value || '-' },
    ];
    reviewBox.innerHTML = data.map(d => `<div class="review-item"><span class="review-label"><i class="fas ${d.icon}"></i> ${d.label}</span><span class="review-value">${d.value}</span></div>`).join('');
}

// رفع صورة المؤثر
document.getElementById('infProfileImageInput')?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('infImage').value = event.target.result;
            document.getElementById('infImageLabel').textContent = '<i class="fas fa-check-circle"></i> تم تحميل الصورة بنجاح';
            showToast('تم تحميل الصورة بنجاح', 'success');
        };
        reader.readAsDataURL(file);
    }
});

// ===== تسجيل تاجر =====
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!document.getElementById('termsCheckbox').checked) { showToast('يجب الموافقة على الشروط', 'error'); return; }
    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = paymentRadio ? paymentRadio.value : '';
    if (!paymentMethod) { showToast('يرجى اختيار طريقة الدفع', 'error'); return; }
    const interests = [];
    document.querySelectorAll('#interestsGrid input[type="checkbox"]:checked').forEach(cb => interests.push(cb.value));
    const platforms = [];
    document.querySelectorAll('#pageMerchantRegister .interests-grid input[type="checkbox"]:checked').forEach(cb => {
        if (['Instagram', 'TikTok', 'YouTube', 'Snapchat'].includes(cb.value)) platforms.push(cb.value);
    });
    const newMerchant = { 
        id: Date.now(), name: document.getElementById('regName').value, project: document.getElementById('regProject').value, 
        type: document.getElementById('regType').value, country: document.getElementById('regCountry').value, 
        phone: document.getElementById('regPhone').value, email: document.getElementById('regEmail').value, 
        password: document.getElementById('regPassword').value, bio: document.getElementById('regBio').value,
        website: document.getElementById('regWebsite')?.value || '', ageGroup: document.getElementById('regAgeGroup')?.value || '',
        interests: interests, platforms: platforms, budget: document.getElementById('regBudget')?.value || '',
        paymentMethod, createdAt: new Date().toISOString() 
    };
    merchants.push(newMerchant); localStorage.setItem('merchants', JSON.stringify(merchants));
    currentMerchant = newMerchant; localStorage.setItem('currentMerchant', JSON.stringify(currentMerchant));
    showToast('تم التسجيل بنجاح! <i class="fas fa-party-horn"></i>', 'success'); showPage('merchantDashboard'); loadMerchantDashboard();
});

// ===== تسجيل مؤثر جديد =====
document.getElementById('influencerRegForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!document.getElementById('infTermsCheckbox').checked) { showToast('يجب الموافقة على الشروط', 'error'); return; }
    const newInfluencer = { 
        id: Date.now(), 
        name: document.getElementById('infName').value, 
        nickname: document.getElementById('infNickname').value || '',
        followers: parseInt(document.getElementById('infFollowers').value), 
        category: document.getElementById('infCategory').value, 
        country: document.getElementById('infCountry').value,
        city: document.getElementById('infCountry').value,
        image: document.getElementById('infImage').value || '', 
        facebook: document.getElementById('infFacebook').value || '',
        instagram: document.getElementById('infInstagram').value || '', 
        snapchat: document.getElementById('infSnapchat').value || '',
        tiktok: document.getElementById('infTiktok').value || '', 
        youtube: document.getElementById('infYoutube').value || '',
        email: document.getElementById('infEmail').value, 
        password: document.getElementById('infPassword').value, 
        bio: document.getElementById('infBio').value, 
        rating: 0, completedCampaigns: 0, wallet: 0, badges: [], verified: false, ratings: []
    };
    influencers.push(newInfluencer);
    localStorage.setItem('influencers', JSON.stringify(influencers));
    currentInfluencer = newInfluencer;
    localStorage.setItem('currentInfluencer', JSON.stringify(currentInfluencer));
    showToast('تم تسجيلك كمؤثر بنجاح! <i class="fas fa-party-horn"></i>', 'success');
    showPage('influencerDashboard');
    loadInfluencerDashboard();
});

// ===== تسجيل الدخول =====
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const type = document.getElementById('loginType').value;
    if (type === 'merchant') {
        const merchant = merchants.find(m => m.email === email && m.password === password);
        if (merchant) { currentMerchant = merchant; localStorage.setItem('currentMerchant', JSON.stringify(currentMerchant)); showToast(`مرحباً ${merchant.name} <i class="fas fa-hand-wave"></i>`, 'success'); showPage('merchantDashboard'); loadMerchantDashboard(); }
        else showToast('بيانات غير صحيحة', 'error');
    } else {
        const influencer = influencers.find(i => i.email === email && i.password === password);
        if (influencer) { currentInfluencer = influencer; localStorage.setItem('currentInfluencer', JSON.stringify(currentInfluencer)); showToast(`مرحباً ${influencer.name} <i class="fas fa-hand-wave"></i>`, 'success'); showPage('influencerDashboard'); loadInfluencerDashboard(); }
        else showToast('بيانات غير صحيحة', 'error');
    }
});

// ===== إنشاء حملة =====
document.getElementById('campaignForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!currentMerchant) return;
    const campaign = { id: Date.now(), merchantId: currentMerchant.id, city: document.getElementById('campCity').value, budget: document.getElementById('campBudget').value, days: document.getElementById('campDays').value, details: document.getElementById('campDetails').value, createdAt: new Date().toISOString() };
    campaigns.push(campaign); localStorage.setItem('campaigns', JSON.stringify(campaigns));
    let suggested = influencers.filter(i => campaign.city === 'البلد كاملة' || i.city === campaign.city);
    suggested = suggested.sort((a, b) => (b.rating - a.rating));
    document.getElementById('suggestedInfluencers').innerHTML = suggested.map(inf => `<div class="influencer-card"><img src="${inf.image || 'https://placehold.co/400x300'}"><div class="info"><h3>${inf.name}</h3><div class="category">${inf.category}</div><button onclick="showInfluencerDetail(${inf.id})"><i class="fas fa-paper-plane"></i> إرسال عرض</button></div></div>`).join('');
    document.getElementById('campBudget').value = ''; document.getElementById('campDays').value = ''; document.getElementById('campDetails').value = '';
    showToast('تم إنشاء الحملة بنجاح! <i class="fas fa-rocket"></i>', 'success'); loadMerchantDashboard();
});

// ===== لوحة التاجر - تصميم عصري =====
function loadMerchantDashboard() {
    if (!currentMerchant) return;
    
    document.getElementById('merchantProfileSection').innerHTML = `
        <div class="merchant-avatar-large"><i class="fas fa-store"></i></div>
        <div class="merchant-info-new">
            <h2>${currentMerchant.name}</h2>
            <div class="project-name">${currentMerchant.project}</div>
            <div class="merchant-meta">
                <span><i class="fas fa-tag"></i> ${currentMerchant.type || '-'}</span>
                <span><i class="fas fa-flag"></i> ${currentMerchant.country || currentMerchant.city || '-'}</span>
                <span><i class="fas fa-envelope"></i> ${currentMerchant.email}</span>
            </div>
            <p>${currentMerchant.bio || 'مرحباً، أنا تاجر في منصة مؤثر Go'}</p>
        </div>`;
    
    const myOffers = offers.filter(o => o.merchantId === currentMerchant.id);
    const myCampaigns = campaigns.filter(c => c.merchantId === currentMerchant.id);
    const completed = myOffers.filter(o => o.status === 'completed');
    const totalSpent = completed.reduce((s, o) => s + parseInt(o.budget), 0);
    const platformFee = totalSpent * 0.1;
    
    document.getElementById('merchantStatsRow').innerHTML = `
        <div class="stat-card"><div class="stat-icon offers"><i class="fas fa-bullhorn"></i></div><h3>${myCampaigns.length}</h3><p>إجمالي الحملات</p></div>
        <div class="stat-card"><div class="stat-icon spent"><i class="fas fa-coins"></i></div><h3>${totalSpent} د.أ</h3><p>إجمالي المنفق</p></div>
        <div class="stat-card"><div class="stat-icon fee"><i class="fas fa-percent"></i></div><h3>${platformFee} د.أ</h3><p>رسوم المنصة</p></div>
        <div class="stat-card"><div class="stat-icon completed"><i class="fas fa-check-circle"></i></div><h3>${completed.length}</h3><p>حملات مكتملة</p></div>`;
    
    document.getElementById('merchantReportsNew').innerHTML = `
        <div class="report-item"><span class="report-label-new"><i class="fas fa-chart-line"></i> إجمالي المنفق</span><span class="report-value-new">${totalSpent} دينار</span></div>
        <div class="report-item"><span class="report-label-new"><i class="fas fa-percent"></i> رسوم المنصة (10%)</span><span class="report-value-new">${platformFee} دينار</span></div>
        <div class="report-item"><span class="report-label-new"><i class="fas fa-check-circle"></i> حملات منفذة</span><span class="report-value-new">${completed.length}</span></div>`;
    
    const estimatedViews = completed.reduce((s, o) => s + (parseInt(o.budget) * 100), 0);
    const roi = totalSpent > 0 ? ((estimatedViews * 0.05) / totalSpent * 100).toFixed(1) : 0;
    document.getElementById('roiReportsNew').innerHTML = `
        <div class="report-item"><span class="report-label-new"><i class="fas fa-eye"></i> مشاهدات مقدرة</span><span class="report-value-new">${estimatedViews.toLocaleString()}</span></div>
        <div class="report-item"><span class="report-label-new"><i class="fas fa-chart-simple"></i> عائد تقديري</span><span class="report-value-new">${(estimatedViews * 0.05).toFixed(0)} دينار</span></div>
        <div class="report-item"><span class="report-label-new"><i class="fas fa-chart-line"></i> نسبة ROI</span><span class="report-value-new">${roi}%</span></div>`;
    
    document.getElementById('merchantCampaignsNew').innerHTML = myCampaigns.length ? myCampaigns.map(c => `
        <div class="campaign-item-merchant">
            <p><strong><i class="fas fa-bullhorn"></i> ${c.details.substring(0, 40)}...</strong></p>
            <p><i class="fas fa-coins"></i> ${c.budget} دينار | <i class="fas fa-calendar-alt"></i> ${c.days} يوم | <i class="fas fa-map-marker-alt"></i> ${c.city}</p>
        </div>`).join('') : '<p style="color:#94a3b8;text-align:center;">لا توجد حملات</p>';
}

function updateMerchantChart() {
    const myOffers = offers.filter(o => o.merchantId === currentMerchant?.id);
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'];
    const spentData = myOffers.reduce((acc, o) => { const month = new Date(o.createdAt).getMonth(); acc[month] = (acc[month] || 0) + parseInt(o.budget); return acc; }, {});
    const data = months.map((_, i) => spentData[i] || 0);
    const ctx = document.getElementById('merchantChart')?.getContext('2d');
    if (ctx) { if (merchantChart) merchantChart.destroy(); merchantChart = new Chart(ctx, { type: 'bar', data: { labels: months, datasets: [{ label: 'المبلغ المنفق (دينار)', data: data, backgroundColor: '#d4af37', borderRadius: 10 }] }, options: { responsive: true } }); }
}

window.downloadPDF = function() {
    const element = document.getElementById('merchantDashboard');
    if (element) { html2pdf().set({ margin: 1, filename: `تقرير_${currentMerchant?.name}.pdf`, html2canvas: { scale: 2 }, jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' } }).from(element).save(); showToast('جاري تحميل التقرير...', 'success'); }
};

// ===== لوحة المؤثر - تصميم عصري =====
function loadInfluencerDashboard() {
    if (!currentInfluencer) return;
    updateBadges();
    const inf = influencers.find(i => i.id === currentInfluencer.id);
    if (!inf) return;
    const myOffersAll = offers.filter(o => o.influencerId === currentInfluencer.id);
    
    const fullStars = Math.floor(inf.rating);
    const halfStar = inf.rating % 1 >= 0.5;
    let starsHtml = '';
    for (let i = 0; i < fullStars; i++) starsHtml += '<i class="fas fa-star"></i>';
    if (halfStar) starsHtml += '<i class="fas fa-star-half-alt"></i>';
    while (starsHtml.split('i class=').length - 1 < 5) starsHtml += '<i class="far fa-star"></i>';
    
    document.getElementById('influencerProfileSection').innerHTML = `
        <img src="${inf.image || 'https://placehold.co/200x200/0a1a2e/white?text=مؤثر+جو'}" alt="${inf.name}">
        <div class="inf-profile-info-new">
            <h2>${inf.name} ${inf.nickname ? `<span class="nickname">(${inf.nickname})</span>` : ''} ${inf.verified ? '<span class="verified-badge"><i class="fas fa-check-circle"></i> موثق</span>' : ''}</h2>
            <span class="category-badge">${inf.category}</span> <span class="category-badge">${inf.country || inf.city}</span>
            <div class="inf-profile-rating">${starsHtml} <span>(${inf.rating})</span></div>
            <p>${inf.bio || 'مرحباً، أنا مؤثر في منصة مؤثر Go'}</p>
        </div>`;
    
    const receivedCount = myOffersAll.length;
    const completedCount = myOffersAll.filter(o => o.status === 'completed').length;
    const totalEarnings = myOffersAll.filter(o => o.status === 'completed').reduce((sum, o) => sum + (parseInt(o.budget) * 0.9), 0);
    const pendingCount = myOffersAll.filter(o => o.status === 'pending').length;
    
    document.getElementById('influencerStatsRow').innerHTML = `
        <div class="stat-card"><div class="stat-icon offers"><i class="fas fa-envelope"></i></div><h3>${receivedCount}</h3><p>عروض مستلمة</p></div>
        <div class="stat-card"><div class="stat-icon campaigns"><i class="fas fa-check-circle"></i></div><h3>${completedCount}</h3><p>حملات منفذة</p></div>
        <div class="stat-card"><div class="stat-icon earnings"><i class="fas fa-coins"></i></div><h3>${totalEarnings} د.أ</h3><p>إجمالي الأرباح</p></div>
        <div class="stat-card"><div class="stat-icon pending"><i class="fas fa-clock"></i></div><h3>${pendingCount}</h3><p>عروض معلقة</p></div>`;
    
    document.getElementById('offerFilters').innerHTML = `
        <button class="filter-btn ${currentOfferFilter==='all'?'active':''}" onclick="setOfferFilter('all')">الكل</button>
        <button class="filter-btn ${currentOfferFilter==='pending'?'active':''}" onclick="setOfferFilter('pending')">قيد الانتظار</button>
        <button class="filter-btn ${currentOfferFilter==='accepted'?'active':''}" onclick="setOfferFilter('accepted')">مقبول</button>
        <button class="filter-btn ${currentOfferFilter==='completed'?'active':''}" onclick="setOfferFilter('completed')">مكتمل</button>`;
    
    let filtered = myOffersAll;
    if (currentOfferFilter !== 'all') filtered = myOffersAll.filter(o => o.status === currentOfferFilter);
    const pendingOnly = filtered.filter(o => o.status === 'pending');
    
    document.getElementById('influencerOffersNew').innerHTML = pendingOnly.length ? pendingOnly.map(o => `
        <div class="offer-item-new">
            <div class="offer-top"><span class="offer-merchant-new">${o.merchantName}</span><span class="offer-price"><i class="fas fa-coins"></i> ${o.budget} دينار</span></div>
            <div class="offer-info-new"><i class="fas fa-clipboard-list"></i> ${o.details} | <i class="fas fa-calendar-alt"></i> ${o.days} يوم | <i class="fas fa-video"></i> ${o.contentType || 'غير محدد'} | <i class="fas fa-mobile-alt"></i> ${o.platform || 'غير محدد'}</div>
            ${o.productLink ? `<div class="offer-info-new"><i class="fas fa-link"></i> <a href="${o.productLink}" target="_blank">${o.productLink}</a></div>` : ''}
            <div class="offer-actions"><button class="btn-accept" onclick="respondToOffer(${o.id},'accepted')"><i class="fas fa-check-circle"></i> قبول</button><button class="btn-reject" onclick="respondToOffer(${o.id},'rejected')"><i class="fas fa-times-circle"></i> رفض</button></div>
        </div>`).join('') : '<p style="text-align:center;color:#94a3b8;">لا توجد عروض</p>';
    
    const accepted = filtered.filter(o => o.status === 'accepted' || o.status === 'in_progress');
    document.getElementById('influencerCampaignsNew').innerHTML = accepted.length ? accepted.map(o => `
        <div class="campaign-item-new">
            <span class="campaign-status-new" style="background:${o.status==='accepted'?'rgba(241,196,15,0.15)':'rgba(52,152,219,0.15)'};color:${o.status==='accepted'?'#f1c40f':'#3498db'}">${o.status==='accepted'?'<i class="fas fa-clock"></i> منتظرة':'<i class="fas fa-rocket"></i> قيد التنفيذ'}</span>
            <p style="font-weight:600;color:#0a1a2e;">${o.merchantName} - ${o.details.substring(0,50)}</p>
            <p style="font-size:13px;color:#64748b;"><i class="fas fa-coins"></i> ${o.budget} دينار | <i class="fas fa-calendar-alt"></i> ${o.days} يوم | <i class="fas fa-video"></i> ${o.contentType || ''} | <i class="fas fa-mobile-alt"></i> ${o.platform || ''}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${o.status==='accepted' ? `<button class="btn-start" onclick="startCampaign(${o.id})"><i class="fas fa-play"></i> بدء التنفيذ</button>` : `<button class="btn-complete" onclick="completeCampaign(${o.id})"><i class="fas fa-check-circle"></i> إنهاء</button>`}
                <button class="btn-dashboard small" onclick="showContract(${o.id})"><i class="fas fa-file-contract"></i> عرض العقد</button>
            </div>
        </div>`).join('') : '<p style="text-align:center;color:#94a3b8;">لا توجد حملات نشطة</p>';
    
    document.getElementById('influencerWalletNew').innerHTML = `
        <div class="wallet-icon"><i class="fas fa-wallet"></i></div>
        <div class="wallet-balance">${inf.wallet || 0} دينار</div>
        <div class="wallet-label">رصيدك الحالي (بعد خصم 10%)</div>`;
    
    document.getElementById('badgesContainerNew').innerHTML = inf.badges?.length ? inf.badges.map(b => `<div class="inf-badge" style="margin-bottom:8px;"><i class="fas fa-medal"></i> ${b}</div>`).join('') : '<p style="color:#94a3b8;">لا توجد شارات بعد</p>';
    
    let socialHtml = '<div class="social-links-row">';
    if (inf.facebook) socialHtml += `<a href="${inf.facebook}" target="_blank" class="social-link-item facebook"><i class="fab fa-facebook"></i></a>`;
    if (inf.instagram) socialHtml += `<a href="${inf.instagram}" target="_blank" class="social-link-item instagram"><i class="fab fa-instagram"></i></a>`;
    if (inf.snapchat) socialHtml += `<a href="${inf.snapchat}" target="_blank" class="social-link-item snapchat"><i class="fab fa-snapchat"></i></a>`;
    if (inf.tiktok) socialHtml += `<a href="${inf.tiktok}" target="_blank" class="social-link-item tiktok"><i class="fab fa-tiktok"></i></a>`;
    if (inf.youtube) socialHtml += `<a href="${inf.youtube}" target="_blank" class="social-link-item youtube"><i class="fab fa-youtube"></i></a>`;
    socialHtml += '</div>';
    document.getElementById('infSocialLinks').innerHTML = socialHtml || '<p style="color:#94a3b8;">لا توجد روابط مضافة</p>';
    
    loadPortfolioItems();
}

// ===== دوال معرض الأعمال المتطور =====
function loadPortfolioItems() {
    const userId = currentInfluencer?.id;
    if (!userId) return;
    const items = portfolioItems[userId] || [];
    const container = document.getElementById('portfolioContainerNew');
    if (!container) return;
    let filtered = items;
    if (currentPortfolioFilter !== 'all') filtered = items.filter(item => item.type === currentPortfolioFilter);
    if (filtered.length === 0) {
        container.innerHTML = `<div class="portfolio-empty"><i class="fas fa-images"></i><p>لا توجد أعمال في المعرض بعد</p><p style="font-size:12px;">الأعمال المكتملة من الحملات تضاف تلقائياً</p></div>`;
        return;
    }
    const typeIcons = { 'إعلان': '<i class="fas fa-bullhorn"></i>', 'فيديو': '<i class="fas fa-video"></i>', 'صورة': '<i class="fas fa-image"></i>', 'ريلز': '<i class="fas fa-mobile-alt"></i>', 'تعاون': '<i class="fas fa-handshake"></i>' };
    container.innerHTML = `<div class="portfolio-grid-new">${filtered.map(item => `
        <div class="portfolio-card" onclick="viewPortfolioItem(${item.id})">
            <button class="portfolio-delete-btn" onclick="event.stopPropagation();deletePortfolioItemNew(${item.id})"><i class="fas fa-trash"></i></button>
            <span class="portfolio-type-badge">${typeIcons[item.type] || '<i class="fas fa-folder"></i>'} ${item.type}</span>
            <img src="${item.image || 'https://placehold.co/400x300/0a1a2e/white?text=عمل'}" alt="${item.description}">
            <div class="portfolio-info"><h4>${item.description}</h4>${item.brand ? `<p><i class="fas fa-building"></i> ${item.brand}</p>` : ''}<div class="portfolio-meta">${item.views ? `<span><i class="fas fa-eye"></i> ${parseInt(item.views).toLocaleString()}</span>` : '<span></span>'}<span><i class="fas fa-calendar-alt"></i> ${new Date(item.date).toLocaleDateString('ar-EG')}</span></div></div>
        </div>`).join('')}</div>`;
}

window.filterPortfolio = function() { currentPortfolioFilter = document.getElementById('portfolioFilter')?.value || 'all'; loadPortfolioItems(); };
window.addPortfolioItemNew = function() { document.getElementById('portfolioModal')?.classList.remove('hidden'); document.getElementById('portfolioLink').value = ''; document.getElementById('portfolioDesc').value = ''; document.getElementById('portfolioBrand').value = ''; document.getElementById('portfolioViews').value = ''; document.getElementById('portfolioType').value = 'إعلان'; };
window.closePortfolioModal = function() { document.getElementById('portfolioModal')?.classList.add('hidden'); };

window.savePortfolioItem = function() {
    const link = document.getElementById('portfolioLink')?.value;
    const desc = document.getElementById('portfolioDesc')?.value;
    const brand = document.getElementById('portfolioBrand')?.value;
    const views = document.getElementById('portfolioViews')?.value;
    const type = document.getElementById('portfolioType')?.value;
    if (!link) { showToast('يرجى إدخال رابط العمل', 'error'); return; }
    if (!desc) { showToast('يرجى إدخال وصف العمل', 'error'); return; }
    const userId = currentInfluencer?.id;
    if (!userId) return;
    if (!portfolioItems[userId]) portfolioItems[userId] = [];
    portfolioItems[userId].push({ id: Date.now(), image: link, description: desc, brand: brand, views: views, type: type, date: new Date().toISOString() });
    localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
    closePortfolioModal(); loadPortfolioItems();
    showToast('تم إضافة العمل بنجاح! <i class="fas fa-party-horn"></i>', 'success');
};

window.deletePortfolioItemNew = function(itemId) {
    const userId = currentInfluencer?.id;
    if (!userId) return;
    if (!portfolioItems[userId]) return;
    portfolioItems[userId] = portfolioItems[userId].filter(item => item.id !== itemId);
    localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
    loadPortfolioItems(); showToast('تم حذف العمل', 'info');
};

window.viewPortfolioItem = function(itemId) {
    const userId = currentInfluencer?.id;
    if (!userId) return;
    const items = portfolioItems[userId] || [];
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    document.getElementById('portfolioViewContent').innerHTML = `<span class="close" onclick="closePortfolioView()">&times;</span><img src="${item.image}" alt="${item.description}" class="portfolio-view-image"><div class="portfolio-view-details"><h3>${item.description}</h3><div class="detail-row"><span>النوع:</span><span>${item.type}</span></div>${item.brand ? `<div class="detail-row"><span>العلامة التجارية:</span><span>${item.brand}</span></div>` : ''}${item.views ? `<div class="detail-row"><span>المشاهدات:</span><span>${parseInt(item.views).toLocaleString()}</span></div>` : ''}<div class="detail-row"><span>التاريخ:</span><span>${new Date(item.date).toLocaleDateString('ar-EG')}</span></div></div>`;
    document.getElementById('portfolioViewModal')?.classList.remove('hidden');
};

window.closePortfolioView = function() { document.getElementById('portfolioViewModal')?.classList.add('hidden'); };

function updateInfluencerChart() {
    const myOffers = offers.filter(o => o.influencerId === currentInfluencer?.id && o.status === 'completed');
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'];
    const earningsData = myOffers.reduce((acc, o) => { const month = new Date(o.createdAt).getMonth(); acc[month] = (acc[month] || 0) + (parseInt(o.budget) * 0.9); return acc; }, {});
    const data = months.map((_, i) => earningsData[i] || 0);
    const ctx = document.getElementById('influencerChart')?.getContext('2d');
    if (ctx) { if (influencerChart) influencerChart.destroy(); influencerChart = new Chart(ctx, { type: 'line', data: { labels: months, datasets: [{ label: 'الأرباح (دينار)', data: data, borderColor: '#d4af37', backgroundColor: 'rgba(212,175,55,0.1)', fill: true, tension: 0.3 }] }, options: { responsive: true } }); }
}

function updateBadges() {
    const inf = influencers.find(i => i.id === currentInfluencer?.id);
    if (!inf) return;
    let newBadges = [];
    if (inf.completedCampaigns >= 5) newBadges.push("مؤثر موثوق");
    if (inf.completedCampaigns >= 10) newBadges.push("أفضل مؤثر");
    if (inf.rating >= 4.5) newBadges.push("تقييم ممتاز");
    if (newBadges.length !== inf.badges?.length) { inf.badges = newBadges; localStorage.setItem('influencers', JSON.stringify(influencers)); }
}

function setOfferFilter(filter) { currentOfferFilter = filter; loadInfluencerDashboard(); }

window.respondToOffer = function(offerId, response) {
    const idx = offers.findIndex(o => o.id === offerId);
    if (idx !== -1) { offers[idx].status = response; localStorage.setItem('offers', JSON.stringify(offers)); sendNotification(response === 'accepted' ? 'تم قبول العرض' : 'تم رفض العرض', `العرض من ${offers[idx].merchantName}`); showToast(response === 'accepted' ? 'تم قبول العرض! <i class="fas fa-check-circle"></i>' : 'تم رفض العرض', 'success'); loadInfluencerDashboard(); }
};

window.startCampaign = function(offerId) {
    const idx = offers.findIndex(o => o.id === offerId);
    if (idx !== -1) { offers[idx].status = 'in_progress'; localStorage.setItem('offers', JSON.stringify(offers)); sendNotification('بدأت الحملة', `حملة ${offers[idx].merchantName} في قيد التنفيذ`); showToast('تم بدء الحملة!', 'success'); loadInfluencerDashboard(); }
};

window.completeCampaign = function(offerId) {
    currentRatingOfferId = offerId;
    const offer = offers.find(o => o.id === offerId);
    if (!offer) return;
    document.getElementById('ratingTargetName').innerHTML = `<i class="fas fa-star" style="color:#f59e0b;"></i> قيم تعاونك مع: <strong>${offer.merchantName}</strong>`;
    document.getElementById('ratingComment').value = '';
    showPage('rating');
};

window.submitRating = function(rating) {
    currentRatingValue = rating;
    document.querySelectorAll('.rating-star').forEach((s, i) => { if (i < rating) s.style.color = '#f59e0b'; else s.style.color = '#cbd5e0'; });
};

window.submitRatingWithComment = function() {
    const rating = currentRatingValue || 5;
    const comment = document.getElementById('ratingComment')?.value || '';
    const idx = offers.findIndex(o => o.id === currentRatingOfferId);
    if (idx !== -1) {
        offers[idx].status = 'completed'; offers[idx].influencerRating = rating; offers[idx].reviewComment = comment;
        localStorage.setItem('offers', JSON.stringify(offers));
        const inf = influencers.find(i => i.id === currentInfluencer?.id);
        if (inf) {
            inf.completedCampaigns++; inf.wallet = (inf.wallet || 0) + parseInt(offers[idx].budget) * 0.9;
            if (!inf.ratings) inf.ratings = [];
            inf.ratings.push({ offerId: currentRatingOfferId, rating: rating, comment: comment, date: new Date().toISOString() });
            const allRatings = offers.filter(o => o.influencerId === currentInfluencer.id && o.influencerRating).map(o => o.influencerRating);
            inf.rating = allRatings.length ? (allRatings.reduce((a,b) => a+b,0) / allRatings.length).toFixed(1) : 0;
            localStorage.setItem('influencers', JSON.stringify(influencers));
            const userId = currentInfluencer?.id;
            if (userId) { if (!portfolioItems[userId]) portfolioItems[userId] = []; portfolioItems[userId].push({ id: Date.now(), image: 'https://placehold.co/400x300/0a1a2e/white?text=حملة+مكتملة', description: `حملة ${offers[idx].merchantName} - ${offers[idx].details.substring(0, 30)}`, brand: offers[idx].merchantName, views: parseInt(offers[idx].budget) * 100, type: 'تعاون', date: new Date().toISOString() }); localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems)); }
        }
        showToast(`شكراً لك! قيمت التعاون بـ ${rating} نجوم`, 'success');
        showPage('uploadContent'); loadInfluencerDashboard();
    }
};

window.requestWithdraw = function() {
    const inf = influencers.find(i => i.id === currentInfluencer?.id);
    if (inf && inf.wallet > 0) { showToast(`تم إرسال طلب سحب مبلغ ${inf.wallet} دينار. سيتم معالجته خلال 3 أيام عمل.`, 'success'); }
    else { showToast('لا يوجد رصيد متاح للسحب', 'error'); }
};

document.getElementById('uploadForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!currentInfluencer) return;
    const link = document.getElementById('contentLink').value;
    const description = document.getElementById('contentDescription').value;
    let portfolio = portfolios[currentInfluencer.id] || [];
    portfolio.push({ id: Date.now(), image: link, description: description });
    portfolios[currentInfluencer.id] = portfolio;
    localStorage.setItem('portfolios', JSON.stringify(portfolios));
    showToast('تم رفع المحتوى بنجاح!', 'success');
    showPage('influencerDashboard'); loadInfluencerDashboard();
});

// ===== المحادثات =====
function loadChatUsers() {
    let users = [];
    if (currentMerchant) {
        const uniqueInfluencers = [...new Set(offers.filter(o => o.merchantId === currentMerchant.id).map(o => o.influencerId))];
        users = influencers.filter(i => uniqueInfluencers.includes(i.id)).map(i => ({ id: i.id, name: i.name, type: 'influencer' }));
    } else if (currentInfluencer) {
        const uniqueMerchants = [...new Set(offers.filter(o => o.influencerId === currentInfluencer.id).map(o => o.merchantId))];
        users = merchants.filter(m => uniqueMerchants.includes(m.id)).map(m => ({ id: m.id, name: m.name, type: 'merchant' }));
    }
    document.getElementById('chatUsersList').innerHTML = users.map(u => `<div class="chat-user" onclick="selectChatUser(${u.id},'${u.type}')"><i class="fas ${u.type==='merchant'?'fa-store':'fa-user-astronaut'}"></i> ${u.name}</div>`).join('') || '<p>لا توجد محادثات بعد</p>';
}

window.selectChatUser = function(userId, userType) {
    currentChatWith = { id: userId, type: userType };
    const userName = userType === 'merchant' ? merchants.find(m => m.id === userId)?.name : influencers.find(i => i.id === userId)?.name;
    document.getElementById('chatHeader').innerHTML = `<i class="fas ${userType==='merchant'?'fa-store':'fa-user-astronaut'}"></i> ${userName||'مستخدم'}`;
    loadMessages();
};

function loadMessages() {
    if (!currentChatWith) return;
    const currentId = currentMerchant?.id || currentInfluencer?.id;
    const chatId = [currentId, currentChatWith.id].sort().join('_');
    const chatMessages = messages[chatId] || [];
    document.getElementById('chatMessages').innerHTML = chatMessages.map(m => `<div class="message ${m.senderId===currentId?'message-sent':'message-received'}"><div class="message-bubble">${m.text}</div><div class="message-time">${new Date(m.time).toLocaleTimeString()}</div></div>`).join('');
    const msgContainer = document.getElementById('chatMessages');
    if (msgContainer) msgContainer.scrollTop = msgContainer.scrollHeight;
}

window.sendMessage = function() {
    if (!currentChatWith) return;
    const input = document.getElementById('chatInput');
    if (!input || !input.value.trim()) return;
    const currentId = currentMerchant?.id || currentInfluencer?.id;
    const chatId = [currentId, currentChatWith.id].sort().join('_');
    if (!messages[chatId]) messages[chatId] = [];
    messages[chatId].push({ id: Date.now(), senderId: currentId, text: input.value, time: new Date().toISOString() });
    localStorage.setItem('messages', JSON.stringify(messages));
    input.value = ''; loadMessages();
};

// ===== دوال عامة =====
window.showTerms = function() { document.getElementById('termsModal')?.classList.remove('hidden'); };
window.closeTerms = function() { document.getElementById('termsModal')?.classList.add('hidden'); };
window.logout = function() { currentMerchant = null; currentInfluencer = null; localStorage.removeItem('currentMerchant'); localStorage.removeItem('currentInfluencer'); updateNavButtons(); showPage('home'); showToast('تم تسجيل الخروج', 'info'); };

// ===== تعديل بيانات المؤثر =====
window.showEditProfile = function() {
    let user = JSON.parse(localStorage.getItem('currentInfluencer'));
    if (!user) return;
    let influencersArr = JSON.parse(localStorage.getItem('influencers'));
    let inf = influencersArr?.find(i => i.id === user.id);
    if (!inf) return;
    document.getElementById('editName').value = inf.name || '';
    document.getElementById('editFollowers').value = inf.followers || 0;
    document.getElementById('editImage').value = inf.image || '';
    document.getElementById('editInstagram').value = inf.instagram || '';
    document.getElementById('editTiktok').value = inf.tiktok || '';
    document.getElementById('editBio').value = inf.bio || '';
    let catSelect = document.getElementById('editCategory');
    if (catSelect) { catSelect.innerHTML = '<option>جمال</option><option>موضة</option><option>طعام</option><option>تقنية</option><option>رياضة</option><option>ديني</option><option>سفر</option>'; catSelect.value = inf.category; }
    let citySelect = document.getElementById('editCity');
    if (citySelect) { citySelect.innerHTML = '<option>السعودية</option><option>مصر</option><option>الإمارات</option><option>الأردن</option><option>الكويت</option><option>قطر</option>'; citySelect.value = inf.city; }
    showPage('influencerEdit');
};

document.getElementById('influencerEditForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    let user = JSON.parse(localStorage.getItem('currentInfluencer'));
    if (!user) return;
    let influencersArr = JSON.parse(localStorage.getItem('influencers'));
    let idx = influencersArr?.findIndex(i => i.id === user.id);
    if (idx !== undefined && idx !== -1) {
        influencersArr[idx].name = document.getElementById('editName').value;
        influencersArr[idx].followers = parseInt(document.getElementById('editFollowers').value) || 0;
        influencersArr[idx].category = document.getElementById('editCategory').value;
        influencersArr[idx].city = document.getElementById('editCity').value;
        influencersArr[idx].image = document.getElementById('editImage').value;
        influencersArr[idx].instagram = document.getElementById('editInstagram').value;
        influencersArr[idx].tiktok = document.getElementById('editTiktok').value;
        influencersArr[idx].bio = document.getElementById('editBio').value;
        localStorage.setItem('influencers', JSON.stringify(influencersArr));
        localStorage.setItem('currentInfluencer', JSON.stringify(influencersArr[idx]));
        influencers = influencersArr; currentInfluencer = influencersArr[idx];
        showToast('تم تحديث بياناتك بنجاح!', 'success');
        showPage('influencerDashboard'); loadInfluencerDashboard();
    }
});

// ===== 🆕 تعديل بيانات التاجر =====
window.showEditMerchantProfile = function() {
    if (!currentMerchant) return;
    document.getElementById('editMerchantName').value = currentMerchant.name || '';
    document.getElementById('editMerchantProject').value = currentMerchant.project || '';
    document.getElementById('editMerchantEmail').value = currentMerchant.email || '';
    document.getElementById('editMerchantPhone').value = currentMerchant.phone || '';
    document.getElementById('editMerchantType').value = currentMerchant.type || '';
    document.getElementById('editMerchantCountry').value = currentMerchant.country || '';
    document.getElementById('editMerchantWebsite').value = currentMerchant.website || '';
    document.getElementById('editMerchantPassword').value = '';
    document.getElementById('editMerchantBio').value = currentMerchant.bio || '';
    showPage('merchantEdit');
};

document.getElementById('merchantEditForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!currentMerchant) return;
    
    let merchantsArr = JSON.parse(localStorage.getItem('merchants')) || [];
    let idx = merchantsArr.findIndex(m => m.id === currentMerchant.id);
    
    if (idx !== -1) {
        merchantsArr[idx].name = document.getElementById('editMerchantName').value;
        merchantsArr[idx].project = document.getElementById('editMerchantProject').value;
        merchantsArr[idx].email = document.getElementById('editMerchantEmail').value;
        merchantsArr[idx].phone = document.getElementById('editMerchantPhone').value;
        merchantsArr[idx].type = document.getElementById('editMerchantType').value;
        merchantsArr[idx].country = document.getElementById('editMerchantCountry').value;
        merchantsArr[idx].website = document.getElementById('editMerchantWebsite').value;
        merchantsArr[idx].bio = document.getElementById('editMerchantBio').value;
        
        const newPassword = document.getElementById('editMerchantPassword').value;
        if (newPassword.trim() !== '') {
            merchantsArr[idx].password = newPassword;
        }
        
        localStorage.setItem('merchants', JSON.stringify(merchantsArr));
        localStorage.setItem('currentMerchant', JSON.stringify(merchantsArr[idx]));
        merchants = merchantsArr;
        currentMerchant = merchantsArr[idx];
        
        showToast('تم تحديث بياناتك بنجاح! <i class="fas fa-check-circle"></i>', 'success');
        showPage('merchantDashboard');
        loadMerchantDashboard();
    }
});

// ===== بوابة الدفع الإلكتروني =====
window.showPaymentGateway = function(offerId) {
    const offer = offers.find(o => o.id === offerId);
    if (!offer) { showToast('العرض غير موجود', 'error'); return; }
    document.getElementById('paymentGatewayContent').innerHTML = `<h3><i class="fas fa-credit-card"></i> إتمام الدفع</h3><div class="payment-summary"><p>المؤثر: <strong>${offer.influencerName}</strong></p><p>المبلغ: <span class="amount">${offer.budget} دينار</span></p><p>المدة: ${offer.days} يوم</p></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;"><input type="text" placeholder="اسم حامل البطاقة" id="cardName"><input type="text" placeholder="رقم البطاقة" id="cardNumber" maxlength="16"><input type="text" placeholder="MM/YY" id="cardExpiry"><input type="text" placeholder="CVV" id="cardCvv" maxlength="3"></div><button class="btn-pay" onclick="processPayment(${offerId})" style="margin-top:20px;"><i class="fas fa-lock"></i> دفع ${offer.budget} دينار</button><div class="payment-receipt" id="paymentReceipt"></div>`;
    showPage('payment');
};

window.processPayment = function(offerId) {
    const cardName = document.getElementById('cardName')?.value;
    if (!cardName) { showToast('يرجى إدخال اسم حامل البطاقة', 'error'); return; }
    document.getElementById('paymentReceipt').classList.add('show');
    document.getElementById('paymentReceipt').innerHTML = `<i class="fas fa-check-circle"></i><h3><i class="fas fa-check-circle"></i> تم الدفع بنجاح!</h3><p>رقم العملية: #PAY${Date.now().toString().slice(-8)}</p><p><i class="fas fa-lock"></i> معاملة آمنة ومشفرة</p>`;
    const offer = offers.find(o => o.id === offerId);
    if (offer) { offer.paid = true; localStorage.setItem('offers', JSON.stringify(offers)); }
    showToast('تم الدفع بنجاح! <i class="fas fa-party-horn"></i>', 'success');
    setTimeout(() => showPage('merchantDashboard'), 2500);
};

// ===== العقد الإلكتروني =====
window.showContract = function(offerId) {
    const offer = offers.find(o => o.id === offerId);
    if (!offer) { showToast('العرض غير موجود', 'error'); return; }
    document.getElementById('contractContent').innerHTML = `<div class="contract-header"><h3><i class="fas fa-file-contract"></i> عقد تعاون إلكتروني</h3><div class="contract-number">رقم العقد: CT${offer.id.toString().slice(-6)}</div></div><div class="contract-details"><div class="contract-row"><span><i class="fas fa-user"></i> التاجر:</span><span><strong>${offer.merchantName}</strong></span></div><div class="contract-row"><span><i class="fas fa-user-astronaut"></i> المؤثر:</span><span><strong>${offer.influencerName}</strong></span></div><div class="contract-row"><span><i class="fas fa-coins"></i> المبلغ:</span><span><strong>${offer.budget} دينار</strong></span></div><div class="contract-row"><span><i class="fas fa-calendar-alt"></i> المدة:</span><span><strong>${offer.days} يوم</strong></span></div><div class="contract-row"><span><i class="fas fa-video"></i> نوع المحتوى:</span><span><strong>${offer.contentType || '-'}</strong></span></div><div class="contract-row"><span><i class="fas fa-mobile-alt"></i> المنصة:</span><span><strong>${offer.platform || '-'}</strong></span></div>${offer.productLink ? `<div class="contract-row"><span><i class="fas fa-link"></i> رابط المنتج:</span><span><strong>${offer.productLink}</strong></span></div>` : ''}<div class="contract-row"><span><i class="fas fa-clipboard-list"></i> التفاصيل:</span><span>${offer.details}</span></div></div><div class="contract-signatures"><div class="signature-box"><h4><i class="fas fa-signature"></i> توقيع التاجر</h4>${offer.merchantSigned ? `<div class="signed">${offer.merchantName}</div>` : `<button class="btn-sign" onclick="signContract(${offerId},'merchant')"><i class="fas fa-check"></i> أوافق وأوقع</button>`}</div><div class="signature-box"><h4><i class="fas fa-signature"></i> توقيع المؤثر</h4>${offer.influencerSigned ? `<div class="signed">${offer.influencerName}</div>` : `<button class="btn-sign" onclick="signContract(${offerId},'influencer')"><i class="fas fa-check"></i> أوافق وأوقع</button>`}</div></div>`;
    showPage('contract');
};

window.signContract = function(offerId, role) {
    const idx = offers.findIndex(o => o.id === offerId);
    if (idx === -1) return;
    if (role === 'merchant') { offers[idx].merchantSigned = true; showToast('<i class="fas fa-check-circle"></i> تم توقيعك كتاجر', 'success'); }
    else { offers[idx].influencerSigned = true; showToast('<i class="fas fa-check-circle"></i> تم توقيعك كمؤثر', 'success'); }
    localStorage.setItem('offers', JSON.stringify(offers));
    showContract(offerId);
};

window.showPrivacy = function() { document.getElementById('privacyModal')?.classList.remove('hidden'); };
window.closePrivacy = function() { document.getElementById('privacyModal')?.classList.add('hidden'); };

function handleHashChange() {
    const hash = window.location.hash.substring(1);
    const validPages = ['home', 'influencers', 'about', 'contact', 'login', 'merchantRegister', 'influencerRegister', 'merchantDashboard', 'influencerDashboard', 'chat', 'influencerEdit', 'merchantEdit', 'payment', 'contract'];
    if (validPages.includes(hash)) showPage(hash);
    else showPage('home');
}
window.addEventListener('popstate', handleHashChange);

window.onload = function() { 
    updateNavButtons(); 
    handleHashChange();
    if (Notification.permission !== 'granted' && Notification.permission !== 'denied') { Notification.requestPermission(); }
};

document.getElementById('termsModal')?.addEventListener('click', function(e) { if (e.target === this) closeTerms(); });
document.getElementById('privacyModal')?.addEventListener('click', function(e) { if (e.target === this) closePrivacy(); });
document.getElementById('portfolioViewModal')?.addEventListener('click', function(e) { if (e.target === this) closePortfolioView(); });
document.getElementById('portfolioModal')?.addEventListener('click', function(e) { if (e.target === this) closePortfolioModal(); });