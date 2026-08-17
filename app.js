function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

const modalOverlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');

function closeModal() {
    modalOverlay.style.display = 'none';
}

// 1. شاشة اختيار الحساب والتسجيل
function openAuthModal() {
    modalOverlay.style.display = 'flex';
    modalBody.innerHTML = `
        <div style="text-align: left;"><button onclick="closeModal()" style="background:transparent; border:none; color:white; font-size:1.2rem; cursor:pointer;"><i class="fa-solid fa-xmark"></i></button></div>
        <h3 style="text-align: center; margin-bottom: 10px;">أثر يبدأ بخطوتك</h3>
        <p style="text-align: center; color: var(--text-muted); margin-bottom: 25px;">اختر الطريقة التي تريد أن تبدأ بها</p>
        <div style="display: flex; gap: 20px; flex-wrap: wrap; justify-content: center;">
            <div class="glass-card" style="flex: 1; min-width: 240px; padding: 25px; text-align: center; cursor: pointer;" onclick="openJobSeekerForm()">
                <i class="fa-solid fa-user-tie fa-2x" style="color: var(--accent); margin-bottom: 15px;"></i>
                <h4>أنا أبحث عن فرصة</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin: 15px 0;">حوّل مهاراتك وطموحك إلى فرصة حقيقية.</p>
                <button class="cta-btn">ابدأ كفرد</button>
            </div>
            <div class="glass-card" style="flex: 1; min-width: 240px; padding: 25px; text-align: center; cursor: pointer;" onclick="openCompanyForm()">
                <i class="fa-solid fa-building fa-2x" style="color: var(--primary); margin-bottom: 15px;"></i>
                <h4>أنا شركة أو جهة</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin: 15px 0;">اكتشف المواهب والمهارات التي تحتاجها.</p>
                <button class="secondary-btn">ابدأ كجهة</button>
            </div>
        </div>
    `;
}

function openJobSeekerForm() {
    modalBody.innerHTML = `
        <div style="text-align: left;"><button onclick="closeModal()" style="background:transparent; border:none; color:white; font-size:1.2rem; cursor:pointer;"><i class="fa-solid fa-xmark"></i></button></div>
        <h3>إنشاء حساب باحث عن عمل</h3>
        <form onsubmit="handleRegistration(event, 'seeker')" style="display: flex; flex-direction: column; gap: 15px; margin-top: 20px;">
            <input type="text" placeholder="الاسم الكامل" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="email" placeholder="البريد الإلكتروني" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="tel" placeholder="رقم الهاتف" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="text" placeholder="المدينة (مثال: طرابلس)" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="text" placeholder="مجال الخبرة (مثال: برمجة، تصميم)" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <label style="font-size: 0.85rem; color: var(--text-muted);">رفع السيرة الذاتية (CV):</label>
            <input type="file" style="color: white;">
            <button type="submit" class="cta-btn" style="margin-top: 10px;">إنشاء ملفي</button>
        </form>
    `;
}

function openCompanyForm() {
    modalBody.innerHTML = `
        <div style="text-align: left;"><button onclick="closeModal()" style="background:transparent; border:none; color:white; font-size:1.2rem; cursor:pointer;"><i class="fa-solid fa-xmark"></i></button></div>
        <h3>إنشاء حساب جهة أو شركة</h3>
        <form onsubmit="handleRegistration(event, 'company')" style="display: flex; flex-direction: column; gap: 15px; margin-top: 20px;">
            <input type="text" placeholder="اسم الشركة / الجهة" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="email" placeholder="البريد الإلكتروني للجهة" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="tel" placeholder="رقم الهاتف" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="text" placeholder="المدينة" required style="padding: 12px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <button type="submit" class="cta-btn" style="margin-top: 10px;">إنشاء حساب الجهة</button>
        </form>
    `;
}

function handleRegistration(e, type) {
    e.preventDefault();
    alert("تم إنشاء الحساب التجريبي بنجاح! جاري تحويلك للوحة التحكم...");
    openDashboard();
}

function openDashboard() {
    modalOverlay.style.display = 'flex';
    modalBody.innerHTML = `
        <div style="text-align: left;"><button onclick="closeModal()" style="background:transparent; border:none; color:white; font-size:1.2rem; cursor:pointer;"><i class="fa-solid fa-xmark"></i></button></div>
        <h3 style="color: var(--accent);">مرحباً بك في لوحة تحكم أثر</h3>
        <p style="margin: 10px 0; color: var(--text-muted);">نسبة اكتمال الملف الشخصي: 75%</p>
        <div style="background: rgba(255,255,255,0.1); border-radius: 10px; height: 10px; width: 100%; margin-bottom: 20px;">
            <div style="background: var(--accent); width: 75%; height: 100%; border-radius: 10px;"></div>
        </div>
        <h4 style="margin-bottom: 15px;">حالة الطلبات الحالية:</h4>
        <div class="glass-card" style="padding: 15px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <p style="font-weight: 600;">مصمم واجهات مستخدم UI/UX</p>
                <p style="font-size: 0.8rem; color: var(--text-muted);">شركة التقنية المتقدمة</p>
            </div>
            <span style="background: rgba(16, 185, 129, 0.2); color: #10B981; padding: 5px 12px; border-radius: 8px; font-size: 0.85rem;">قيد المراجعة</span>
        </div>
        <button class="secondary-btn" style="width: 100%; margin-top: 15px;" onclick="closeModal()">العودة للرئيسية</button>
    `;
}

function applyJob(jobTitle) {
    alert("تم تقديم طلبك بنجاح على وظيفة: " + jobTitle + "! (بيانات تجريبية)");
}

// 2. التطوع والمساعدة (بأقسامه الثلاثة المتكاملة)
function openVolunteerModalMain() {
    modalOverlay.style.display = 'flex';
    modalBody.innerHTML = `
        <div style="text-align: left;"><button onclick="closeModal()" style="background:transparent; border:none; color:white; font-size:1.2rem; cursor:pointer;"><i class="fa-solid fa-xmark"></i></button></div>
        <h3 style="color: var(--secondary); text-align: center;"><i class="fa-solid fa-hands-holding-child"></i> التطوع ومساعدة المجتمع</h3>
        <p style="text-align: center; color: var(--text-muted); margin: 10px 0 20px 0;">ساهم بوقتك أو مهارتك أو دعمك.</p>
        <div style="display: flex; gap: 10px; margin-bottom: 20px; justify-content: center; flex-wrap: wrap;">
            <button class="secondary-btn" onclick="showDonationsTab()">التبرعات</button>
            <button class="secondary-btn" onclick="showHelpTab()">أستطيع المساعدة</button>
            <button class="secondary-btn" onclick="showCampaignsTab()">الحملات التطوعية</button>
        </div>
        <div id="volunteer-sub-content">
            <!-- المحتوى الافتراضي يفتح على التبرعات أو أستطيع المساعدة -->
            ${getDonationsHTML()}
        </div>
    `;
}

function showDonationsTab() {
    document.getElementById('volunteer-sub-content').innerHTML = getDonationsHTML();
}

function getDonationsHTML() {
    return `
        <h4 style="margin-bottom: 15px; color: var(--accent);">حالات وحملات التبرع</h4>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            <div class="glass-card" style="padding: 15px;">
                <h5 style="color: var(--text-main); font-size: 1.1rem;">تبرعات لأهل غزة</h5>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin: 8px 0;">حملة تجريبية لدعم الحالات الإنسانية والمحتاجة.</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                    <span style="font-size: 0.85rem; color: var(--accent);">رقم التبرع: سيتم إضافته</span>
                    <button class="secondary-btn" onclick="alert('تم نسخ رقم التبرع التجريبي بنجاح!')" style="padding: 5px 15px; font-size: 0.85rem;">نسخ الرقم</button>
                </div>
            </div>
            <div class="glass-card" style="padding: 15px;">
                <h5 style="color: var(--text-main); font-size: 1.1rem;">تبرعات لمرضى الأورام</h5>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin: 8px 0;">حملة تجريبية للمساهمة في توفير العلاج والدعم الطبي.</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                    <span style="font-size: 0.85rem; color: var(--accent);">رقم التبرع: سيتم إضافته</span>
                    <button class="secondary-btn" onclick="alert('تم نسخ رقم التبرع التجريبي بنجاح!')" style="padding: 5px 15px; font-size: 0.85rem;">نسخ الرقم</button>
                </div>
            </div>
            <div class="glass-card" style="padding: 15px;">
                <h5 style="color: var(--text-main); font-size: 1.1rem;">دعم الأسر المحتاجة</h5>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin: 8px 0;">حملة تجريبية لدعم وتوفير الاحتياجات الأساسية.</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                    <span style="font-size: 0.85rem; color: var(--accent);">رقم التبرع: سيتم إضافته</span>
                    <button class="secondary-btn" onclick="alert('تم نسخ رقم التبرع التجريبي بنجاح!')" style="padding: 5px 15px; font-size: 0.85rem;">نسخ الرقم</button>
                </div>
            </div>
        </div>
        <p style="text-align: center; color: var(--text-muted); font-size: 0.8rem; margin-top: 15px;">جميع الأرقام والبيانات المعروضة تجريبية لأغراض العرض فقط، ويتم تحديثها من الجهات المعتمدة عند إطلاق المنصة.</p>
    `;
}

function showHelpTab() {
    document.getElementById('volunteer-sub-content').innerHTML = `
        <h4 style="margin-bottom: 10px; color: var(--accent);">أستطيع أن أساعد</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 15px;">لأن المساعدة ليست دائماً بالمال، ربما تملك مهارة أو وقتاً يمكن أن يصنع فرقاً.</p>
        <form onsubmit="handleHelpSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
            <input type="text" id="help-text" placeholder="ما الذي تستطيع تقديمه؟ (مثال: أستطيع تصميم منشورات)" required style="padding: 10px; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <select id="help-type" style="padding: 10px; border-radius: 8px; border: 1px solid var(--glass-border); background: #0F172A; color: white;">
                <option value="تعليمية">مساعدة تعليمية</option>
                <option value="تقنية">مساعدة تقنية</option>
                <option value="تصميم">تصميم</option>
                <option value="تصوير">تصوير</option>
                <option value="تنظيم فعاليات">تنظيم فعاليات</option>
                <option value="ترجمة">ترجمة</option>
                <option value="أخرى">أخرى</option>
            </select>
            <input type="text" id="help-city" placeholder="المدينة" required style="padding: 10px; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <input type="text" id="help-contact" placeholder="وسيلة التواصل (رقم الهاتف أو البريد الإلكتروني)" required style="padding: 10px; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white;">
            <button type="submit" class="cta-btn" style="margin-top: 5px;">إرسال طلب المساعدة</button>
        </form>
    `;
}

function handleHelpSubmit(e) {
    e.preventDefault();
    const helpData = {
        text: document.getElementById('help-text').value,
        type: document.getElementById('help-type').value,
        city: document.getElementById('help-city').value,
        contact: document.getElementById('help-contact').value
    };
    let localHelps = JSON.parse(localStorage.getItem('athar_helps') || '[]');
    localHelps.push(helpData);
    localStorage.setItem('athar_helps', JSON.stringify(localHelps));

    alert("تم تسجيل رغبتك في المساعدة بنجاح.\nسيتم التواصل معك عند توفر فرصة مناسبة.");
    closeModal();
}

function showCampaignsTab() {
    document.getElementById('volunteer-sub-content').innerHTML = `
        <div style="text-align: center; padding: 30px 10px;">
            <i class="fa-solid fa-people-group fa-3x" style="color: var(--secondary); margin-bottom: 15px;"></i>
            <h4 style="margin-bottom: 10px;">الحملات التطوعية</h4>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 15px; line-height: 1.6;">نعمل على تجهيز مجموعة من المبادرات والحملات التطوعية التي يمكنكم المشاركة فيها قريباً.</p>
            <p style="color: var(--accent); font-size: 0.85rem; margin-bottom: 20px;">قريباً... سيكون بإمكانك اكتشاف المبادرات القريبة منك والمشاركة فيها.</p>
            <button class="secondary-btn" onclick="alert('قريباً جداً سيتم إطلاق الحملات التطوعية!')">استكشف الحملات قريباً</button>
        </div>
    `;
}

// 3. المسار الديني
function openReligiousModal() {
    modalOverlay.style.display = 'flex';
    modalBody.innerHTML = `
        <div style="text-align: left;"><button onclick="closeModal()" style="background:transparent; border:none; color:white; font-size:1.2rem; cursor:pointer;"><i class="fa-solid fa-xmark"></i></button></div>
        <h3 style="color: var(--accent); text-align: center;"><i class="fa-solid fa-mosque"></i> المسار الديني</h3>
        <div style="display: flex; gap: 10px; margin: 20px 0; justify-content: center; flex-wrap: wrap;">
            <button class="secondary-btn" onclick="showPrayerTimes()">مواقيت الصلاة</button>
            <button class="secondary-btn" onclick="showTasbeeh()">السبحة الإلكترونية</button>
            <button class="secondary-btn" onclick="requestLocation()">المساجد القريبة</button>
        </div>
        <div id="religious-content" style="margin-top: 15px; text-align: center;">
            <p style="color: var(--text-muted);">اختر إحدى الخدمات بالأعلى للاستخدام الفوري.</p>
        </div>
    `;
}

function showPrayerTimes() {
    document.getElementById('religious-content').innerHTML = `
        <h4>مواقيت الصلاة (طرابلس)</h4>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 15px;">
            <div class="glass-card" style="padding: 10px;">الفجر: 04:30 AM</div>
            <div class="glass-card" style="padding: 10px;">الظهر: 01:15 PM</div>
            <div class="glass-card" style="padding: 10px;">العصر: 04:45 PM</div>
            <div class="glass-card" style="padding: 10px;">المغرب: 07:50 PM</div>
            <div class="glass-card" style="padding: 10px;">العشاء: 09:15 PM</div>
        </div>
        <p style="margin-top: 15px; color: var(--accent); font-size: 0.9rem;">الصلاة القادمة: العصر (باقي 01:32:45)</p>
    `;
}

let tasbeehCount = 0;
function showTasbeeh() {
    document.getElementById('religious-content').innerHTML = `
        <h4>السبحة الإلكترونية</h4>
        <div style="font-size: 3rem; font-weight: bold; color: var(--accent); margin: 20px 0;" id="counter-display">${tasbeehCount}</div>
        <button class="cta-btn" onclick="incrementTasbeeh()" style="padding: 15px 30px; font-size: 1.2rem;">اضغط للتسبيح</button>
        <button class="secondary-btn" onclick="resetTasbeeh()" style="margin-top: 10px; display: block; margin-left: auto; margin-right: auto;">إعادة العداد</button>
    `;
}

function incrementTasbeeh() {
    tasbeehCount++;
    document.getElementById('counter-display').innerText = tasbeehCount;
}

function resetTasbeeh() {
    tasbeehCount = 0;
    document.getElementById('counter-display').innerText = tasbeehCount;
}

function requestLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            window.open(`https://www.google.com/maps/search/mosques/@${lat},${lng},15z`, '_blank');
        }, () => {
            alert("لإظهار المساجد القريبة منك، يرجى السماح بالوصول إلى موقعك من متصفحك.");
        });
    } else {
        alert("المتصفح لا يدعم تحديد الموقع الجغرافي.");
    }
}

// إغلاق النافذة عند النقر خارجها
window.onclick = function(event) {
    if (event.target == modalOverlay) {
        closeModal();
    }
}