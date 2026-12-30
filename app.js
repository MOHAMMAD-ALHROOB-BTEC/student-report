/**
 * Student Report Submission Portal
 * Ministry of Education & Pearson BTEC
 * Integrated with Google Drive & Google Sheets (Multi-User & Portable)
 */

// =========================================================================
// 1. Multilingual Translations Dictionary
// =========================================================================
const translations = {
    ar: {
        pageTitle: "بوابة تسليم تقارير الطلبة | وزارة التربية والتعليم & Pearson",
        jordanKingdom: "المملكة الأردنية الهاشمية",
        ministryTitle: "وزارة التربية والتعليم",
        btecProgram: "برامج BTEC المعتمدة",
        darkMode: "الوضع الليلي",
        lightMode: "الوضع النهاري",
        langLabel: "English",
        heroBadge: "بوابة التسليم الرقمي للمشاريع والتقارير المهنية",
        heroTitle: "منصة رفع تقارير الطلبة",
        heroSubtitle: "يرجى تعبئة بيانات الطالب بدقة وإرفاق ملف التقرير بتنسيق مضغوط (ZIP / RAR / 7Z)",
        sectionStudentTitle: "بيانات الطالب",
        sectionStudentDesc: "أدخل الاسم الكامل واختر المرحلة الدراسية المعتمدة",
        studentNameLabel: "اسم الطالب الرباعي",
        nameHint: "يرجى كتابة الاسم الرباعي كما هو مسجل في المدرسة",
        gradeLabel: "الصف والمستوى الدراسي",
        grade10Title: "الصف العاشر",
        grade10Sub: "Level 2 - التعليم المهني",
        grade11Title: "الصف الأول ثانوي",
        grade11Sub: "Level 3 part 1 - السنة الأولى",
        grade12Title: "الصف الثاني عشر",
        grade12Sub: "Level 3 part 2 - التخرج والمشروع",
        sectionTaskTitle: "بيانات المهمة أو التقرير",
        sectionTaskDesc: "حدد عنوان المهمة المطلوبة ورقم الوحدة",
        taskNameLabel: "اسم المهمة / عنوان المشروع",
        quickSuggestions: "اقتراحات سريعة:",
        sectionUploadTitle: "رفع ملف التقرير المضغوط",
        sectionUploadDesc: "يجب أن يكون الملف مضغوطاً بصيغة (ZIP, RAR, 7Z) يحتوي على كافة المستندات والأدلة",
        dropzonePromptTitle: "اسحب وأفلت الملف المضغوط هنا",
        dropzonePromptSubtitle: "أو اضغط للتصفح واختيار الملف من جهازك",
        fileSizeLimit: "الحد الأقصى: 50 ميغابايت",
        fileReadyBadge: "جاهز للرفع",
        submitBtn: "إرسال التقرير واعتماد التسليم",
        submitNotice: "يتم حفظ وتوثيق التسليمات إلكترونياً مع رقم مرجعي رسمي في Google Drive",
        successTitle: "تم استلام التقرير بنجاح!",
        successSub: "تم حفظ الملف وتوثيق التسليم في سجلات Google Drive الخاصة بالمادة",
        receiptTitle: "إشعار تسليم مهمة دراسية",
        receiptStudent: "اسم الطالب:",
        receiptGrade: "الصف والمستوى:",
        receiptTask: "اسم المهمة:",
        receiptFile: "الملف المرفق:",
        receiptDate: "تاريخ ووقت التسليم:",
        printBtn: "طباعة / حفظ الإشعار",
        newSubmitBtn: "تسليم تقرير جديد",
        footerCopy: "جميع الحقوق محفوظة © وزارة التربية والتعليم & Pearson Education 2026",
        teacherSetupBtn: "دليل المعلم: ربط Google Drive",
        teacherModalTitle: "دليل ربط Google Drive (خاص بالمعلمين)",
        teacherModalSub: "اتبع الخطوات التالية لتصلك ملفات طلبتك مباشرة إلى حساب Google Drive الخاص بك",
        step1Title: "إنشاء جدول Google Sheets جديد",
        step1Desc: "افتح حسابك في جوجل وانتقل إلى Google Sheets لإنشاء جدول جديد، وسمّه مثلاً: 'تقارير الطلبة'.",
        step2Title: "فتح Apps Script ولصق الكود",
        step2Desc: "من شريط القوائم العلوي في الجدول، اضغط على ملحقات (Extensions) ثم Apps Script. امسح أي كود موجود والصق هذا الكود:",
        step3Title: "نشر الكود كتطبيق ويب (Deploy as Web App)",
        step3Desc: "اضغط في أعلى الصفحة على Deploy (نشر) ⬅️ New deployment (نشر جديد) ⬅️ واختر نوع Web app (تطبيق ويب):",
        step3Desc2: "اضغط Deploy ووافق على الصلاحيات، ثم انسخ رابط الـ Web app URL الناتج.",
        step4Title: "حفظ الرابط في ملف config.js أو اختباره هنا",
        step4Desc: "الصق الرابط في ملف config.js في السطر 13 (للنسخ الدائم لزملائك)، أو الصقه هنا للاختبار الفوري:",
        saveUrlBtn: "حفظ وتفعيل",
        closeBtn: "إغلاق الدليل",
        
        // Validation messages
        errNameRequired: "يرجى إدخال اسم الطالب كاملاً (كلمتين على الأقل)",
        errGradeRequired: "يرجى اختيار الصف والمستوى الدراسي",
        errTaskRequired: "يرجى إدخال اسم المهمة أو التقرير",
        errFileRequired: "يرجى إرفاق ملف التقرير المضغوط",
        errFileType: "نوع الملف غير مدعوم! يرجى اختيار ملف مضغوط (.zip, .rar, .7z, .tar, .gz)",
        errFileSize: "حجم الملف كبير جداً! الحد الأقصى المسموح به هو 50 ميغابايت لجوجل درايف.",
        errUploadFailed: "حدث خطأ أثناء الرفع إلى Google Drive، يرجى التحقق من صحة الرابط وتكرار المحاولة.",
        warnNoUrlConfigured: "تنبيه للمعلم: لم يتم ربط رابط Google Apps Script بعد. اضغط على زر 'دليل المعلم' في أسفل الصفحة لربط حسابك في دقيقتين."
    },
    en: {
        pageTitle: "Student Report Submission Portal | Ministry of Education & Pearson",
        jordanKingdom: "Hashemite Kingdom of Jordan",
        ministryTitle: "Ministry of Education",
        btecProgram: "Certified BTEC Programs",
        darkMode: "Dark Mode",
        lightMode: "Light Mode",
        langLabel: "العربية",
        heroBadge: "Digital Submission Portal for Vocational Projects & Reports",
        heroTitle: "Student Report Submission",
        heroSubtitle: "Please fill in student details carefully and attach the report as a compressed archive (ZIP / RAR / 7Z)",
        sectionStudentTitle: "Student Information",
        sectionStudentDesc: "Enter student's full name and choose the accredited grade level",
        studentNameLabel: "Full Student Name",
        nameHint: "Please enter your full 4-part name as registered at school",
        gradeLabel: "Grade & Academic Level",
        grade10Title: "Grade 10",
        grade10Sub: "Level 2 - Vocational Education",
        grade11Title: "Grade 11 (1st Secondary)",
        grade11Sub: "Level 3 Part 1 - Year 1",
        grade12Title: "Grade 12 (2nd Secondary)",
        grade12Sub: "Level 3 Part 2 - Graduation & Final Project",
        sectionTaskTitle: "Task & Assignment Details",
        sectionTaskDesc: "Specify the assignment title and unit details",
        taskNameLabel: "Task / Assignment Name",
        quickSuggestions: "Quick Suggestions:",
        sectionUploadTitle: "Upload Compressed Report File",
        sectionUploadDesc: "The file must be a compressed archive (ZIP, RAR, 7Z) containing all documents and evidence",
        dropzonePromptTitle: "Drag & drop compressed archive here",
        dropzonePromptSubtitle: "or click to browse from your device",
        fileSizeLimit: "Max size: 50 MB",
        fileReadyBadge: "Ready to upload",
        submitBtn: "Submit Report & Finalize",
        submitNotice: "Submissions are recorded electronically with an official reference ID in Google Drive",
        successTitle: "Report Submitted Successfully!",
        successSub: "Your file has been stored and logged into Google Drive course records",
        receiptTitle: "Assignment Submission Receipt",
        receiptStudent: "Student Name:",
        receiptGrade: "Grade & Level:",
        receiptTask: "Assignment Name:",
        receiptFile: "Attached File:",
        receiptDate: "Submission Timestamp:",
        printBtn: "Print / Save Receipt",
        newSubmitBtn: "Submit Another Report",
        footerCopy: "All rights reserved © Ministry of Education & Pearson Education 2026",
        teacherSetupBtn: "Teacher Guide: Connect Google Drive",
        teacherModalTitle: "Teacher Setup Guide: Connect Google Drive",
        teacherModalSub: "Follow these simple steps so that student submissions are saved directly to your personal Google Drive",
        step1Title: "Create a new Google Sheet",
        step1Desc: "Open Google Sheets and create a new spreadsheet, name it e.g. 'Student Reports'.",
        step2Title: "Open Apps Script and paste code",
        step2Desc: "From the menu click Extensions ➡️ Apps Script. Delete any code there and paste this script:",
        step3Title: "Deploy as Web App",
        step3Desc: "Click Deploy ➡️ New deployment ➡️ Select Web app type:",
        step3Desc2: "Click Deploy, authorize permissions, and copy the generated Web app URL.",
        step4Title: "Save URL in config.js or test it here",
        step4Desc: "Paste the URL into config.js line 13 for permanent sharing, or enter it here for instant browser testing:",
        saveUrlBtn: "Save & Activate",
        closeBtn: "Close Guide",
        
        // Validation messages
        errNameRequired: "Please enter the student's full name (at least 2 words)",
        errGradeRequired: "Please select a grade and academic level",
        errTaskRequired: "Please enter the assignment / task name",
        errFileRequired: "Please upload a compressed report file",
        errFileType: "Unsupported file type! Please select a compressed file (.zip, .rar, .7z, .tar, .gz)",
        errFileSize: "File size exceeds limit! Maximum allowed size is 50 MB for Google Drive.",
        errUploadFailed: "Upload to Google Drive failed. Please verify your script URL and try again.",
        warnNoUrlConfigured: "Teacher notice: Google Apps Script URL is not configured yet. Click 'Teacher Guide' below to link your Google Drive in 2 minutes."
    }
};

// State variables
let currentLang = localStorage.getItem('portal_lang') || 'ar';
let currentTheme = localStorage.getItem('portal_theme') || 'light';
let selectedFile = null;

// ==========================================
// Dynamic URL Resolution (config.js + local)
// ==========================================
function getActiveScriptUrl() {
    if (typeof PORTAL_CONFIG !== 'undefined' && PORTAL_CONFIG.GOOGLE_SCRIPT_URL && PORTAL_CONFIG.GOOGLE_SCRIPT_URL.startsWith('http')) {
        return PORTAL_CONFIG.GOOGLE_SCRIPT_URL.trim();
    }
    const localUrl = localStorage.getItem('portal_custom_script_url');
    if (localUrl && localUrl.startsWith('http')) {
        return localUrl.trim();
    }
    return '';
}

// DOM Elements
const docEl = document.documentElement;
const themeToggleBtn = document.getElementById('themeToggleBtn');
const langToggleBtn = document.getElementById('langToggleBtn');
const langLabel = document.getElementById('langLabel');
const reportForm = document.getElementById('reportUploadForm');
const studentNameInput = document.getElementById('studentName');
const clearNameBtn = document.getElementById('clearNameBtn');
const taskNameInput = document.getElementById('taskName');
const fileInput = document.getElementById('fileInput');
const dropzoneArea = document.getElementById('dropzoneArea');
const dropzonePrompt = document.getElementById('dropzonePrompt');
const filePreviewCard = document.getElementById('filePreviewCard');
const fileNameDisplay = document.getElementById('fileNameDisplay');
const fileSizeDisplay = document.getElementById('fileSizeDisplay');
const fileExtDisplay = document.getElementById('fileExtDisplay');
const fileProgressFill = document.getElementById('fileProgressFill');
const removeFileBtn = document.getElementById('removeFileBtn');
const submitBtn = document.getElementById('submitBtn');
const btnLoader = document.getElementById('btnLoader');
const btnIcon = document.getElementById('btnIcon');
const btnText = document.getElementById('btnText');
const successModal = document.getElementById('successModal');
const printReceiptBtn = document.getElementById('printReceiptBtn');
const newSubmissionBtn = document.getElementById('newSubmissionBtn');

// Teacher Setup Elements
const openTeacherModalBtn = document.getElementById('openTeacherModalBtn');
const closeTeacherModalBtn = document.getElementById('closeTeacherModalBtn');
const closeTeacherModalBottomBtn = document.getElementById('closeTeacherModalBottomBtn');
const teacherModal = document.getElementById('teacherModal');
const copyScriptBtn = document.getElementById('copyScriptBtn');
const copyCodeText = document.getElementById('copyCodeText');
const scriptCodeBlock = document.getElementById('scriptCodeBlock');
const teacherScriptUrlInput = document.getElementById('teacherScriptUrlInput');
const saveTeacherUrlBtn = document.getElementById('saveTeacherUrlBtn');
const urlStatusMessage = document.getElementById('urlStatusMessage');

// Error message elements
const nameError = document.getElementById('nameError');
const gradeError = document.getElementById('gradeError');
const taskError = document.getElementById('taskError');
const fileError = document.getElementById('fileError');

// ==========================================
// 2. Theme Management (Dark / Light)
// ==========================================
function applyTheme(theme) {
    currentTheme = theme;
    docEl.setAttribute('data-theme', theme);
    localStorage.setItem('portal_theme', theme);

    const themeIcon = themeToggleBtn.querySelector('.control-icon i');
    const themeText = themeToggleBtn.querySelector('.control-text');

    if (theme === 'dark') {
        themeIcon.className = 'fa-solid fa-sun';
        themeText.textContent = translations[currentLang].lightMode;
    } else {
        themeIcon.className = 'fa-solid fa-moon';
        themeText.textContent = translations[currentLang].darkMode;
    }
}

themeToggleBtn.addEventListener('click', () => {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
});

// ==========================================
// 3. Language & Internationalization (I18N)
// ==========================================
function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portal_lang', lang);

    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    docEl.setAttribute('dir', dir);
    docEl.setAttribute('lang', lang);

    document.title = translations[lang].pageTitle;
    langLabel.textContent = translations[lang].langLabel;

    // Update all i18n text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update input placeholders
    if (studentNameInput) {
        studentNameInput.placeholder = studentNameInput.getAttribute(`data-placeholder-${lang}`) || '';
    }
    if (taskNameInput) {
        taskNameInput.placeholder = taskNameInput.getAttribute(`data-placeholder-${lang}`) || '';
    }

    // Refresh theme button label
    applyTheme(currentTheme);
}

langToggleBtn.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

// ==========================================
// 4. Input Helpers & Clear Button
// ==========================================
studentNameInput.addEventListener('input', () => {
    clearNameBtn.style.display = studentNameInput.value.trim() ? 'flex' : 'none';
    clearError(nameError);
});

clearNameBtn.addEventListener('click', () => {
    studentNameInput.value = '';
    clearNameBtn.style.display = 'none';
    studentNameInput.focus();
});

taskNameInput.addEventListener('input', () => {
    clearError(taskError);
});

// Suggestion Chips Click
document.querySelectorAll('.chip-btn').forEach(chip => {
    chip.addEventListener('click', () => {
        taskNameInput.value = chip.getAttribute('data-fill');
        taskNameInput.focus();
        clearError(taskError);
    });
});

// Grade selection changes
document.querySelectorAll('input[name="gradeLevel"]').forEach(radio => {
    radio.addEventListener('change', () => {
        clearError(gradeError);
    });
});

// ==========================================
// 5. File Drag & Drop and Upload Handler
// ==========================================
const validExtensions = (typeof PORTAL_CONFIG !== 'undefined' && PORTAL_CONFIG.ALLOWED_EXTENSIONS) ? PORTAL_CONFIG.ALLOWED_EXTENSIONS : ['.zip', '.rar', '.7z', '.tar', '.gz'];
const maxFileSizeMB = (typeof PORTAL_CONFIG !== 'undefined' && PORTAL_CONFIG.MAX_FILE_SIZE_MB) ? PORTAL_CONFIG.MAX_FILE_SIZE_MB : 50;
const maxFileSizeBytes = maxFileSizeMB * 1024 * 1024;

function formatBytes(bytes, decimals = 1) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

function validateAndSetFile(file) {
    clearError(fileError);
    if (!file) return false;

    const fileName = file.name.toLowerCase();
    const hasValidExt = validExtensions.some(ext => fileName.endsWith(ext));

    if (!hasValidExt) {
        showError(fileError, translations[currentLang].errFileType);
        resetFileInput();
        return false;
    }

    if (file.size > maxFileSizeBytes) {
        showError(fileError, translations[currentLang].errFileSize);
        resetFileInput();
        return false;
    }

    selectedFile = file;

    // Show preview card
    const ext = fileName.split('.').pop().toUpperCase();
    fileNameDisplay.textContent = file.name;
    fileSizeDisplay.textContent = formatBytes(file.size);
    fileExtDisplay.textContent = ext;

    dropzonePrompt.style.display = 'none';
    filePreviewCard.style.display = 'flex';

    fileProgressFill.style.width = '100%';
    return true;
}

function resetFileInput() {
    selectedFile = null;
    fileInput.value = '';
    dropzonePrompt.style.display = 'block';
    filePreviewCard.style.display = 'none';
}

// Drag & drop listeners
['dragenter', 'dragover'].forEach(eventName => {
    dropzoneArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzoneArea.classList.add('dragover');
    });
});

['dragleave', 'drop'].forEach(eventName => {
    dropzoneArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzoneArea.classList.remove('dragover');
    });
});

dropzoneArea.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    if (dt && dt.files && dt.files.length > 0) {
        validateAndSetFile(dt.files[0]);
    }
});

dropzoneArea.addEventListener('click', (e) => {
    if (e.target.closest('#removeFileBtn')) return;
    if (!selectedFile) {
        fileInput.click();
    }
});

fileInput.addEventListener('change', (e) => {
    if (fileInput.files && fileInput.files.length > 0) {
        validateAndSetFile(fileInput.files[0]);
    }
});

removeFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    resetFileInput();
});

// Convert File to Base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const base64String = reader.result.split(',')[1];
            resolve(base64String);
        };
        reader.onerror = error => reject(error);
        reader.readAsDataURL(file);
    });
}

// ==========================================
// 6. Validation Helpers
// ==========================================
function showError(element, msg) {
    element.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${msg}`;
    element.classList.add('visible');
}

function clearError(element) {
    element.textContent = '';
    element.classList.remove('visible');
}

function validateForm() {
    let isValid = true;

    // 1. Student Name
    const nameVal = studentNameInput.value.trim();
    if (!nameVal || nameVal.split(/\s+/).length < 2) {
        showError(nameError, translations[currentLang].errNameRequired);
        isValid = false;
    } else {
        clearError(nameError);
    }

    // 2. Grade Selection
    const selectedGrade = document.querySelector('input[name="gradeLevel"]:checked');
    if (!selectedGrade) {
        showError(gradeError, translations[currentLang].errGradeRequired);
        isValid = false;
    } else {
        clearError(gradeError);
    }

    // 3. Task Name
    const taskVal = taskNameInput.value.trim();
    if (!taskVal || taskVal.length < 3) {
        showError(taskError, translations[currentLang].errTaskRequired);
        isValid = false;
    } else {
        clearError(taskError);
    }

    // 4. File
    if (!selectedFile) {
        showError(fileError, translations[currentLang].errFileRequired);
        isValid = false;
    } else {
        clearError(fileError);
    }

    return isValid;
}

// ==========================================
// 7. Form Submission to Google Drive & Receipt
// ==========================================
reportForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm()) {
        const firstError = document.querySelector('.error-msg.visible');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    const scriptUrl = getActiveScriptUrl();

    // If teacher hasn't configured a URL yet
    if (!scriptUrl) {
        const proceedDemo = confirm(translations[currentLang].warnNoUrlConfigured + "\n\nهل تريد المتابعة في وضع التجربة والمحاكاة الآن؟");
        if (!proceedDemo) {
            teacherModal.classList.add('active');
            return;
        }
    }

    // Enter loading state
    submitBtn.disabled = true;
    btnLoader.style.display = 'inline-block';
    btnIcon.style.display = 'none';

    const studentName = studentNameInput.value.trim();
    const selectedGrade = document.querySelector('input[name="gradeLevel"]:checked').value;
    const taskName = taskNameInput.value.trim();
    const fileName = selectedFile.name;
    const fileSize = formatBytes(selectedFile.size);

    // Generate unique reference
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const refId = `JO-BTEC-2026-${randomNum}`;

    try {
        if (scriptUrl) {
            // Real Upload to Google Apps Script / Google Drive
            const fileBase64 = await fileToBase64(selectedFile);
            const payload = {
                refId: refId,
                studentName: studentName,
                gradeLevel: selectedGrade,
                taskName: taskName,
                fileName: fileName,
                fileSize: fileSize,
                fileType: selectedFile.type || 'application/octet-stream',
                fileData: fileBase64
            };

            await fetch(scriptUrl, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'text/plain'
                },
                body: JSON.stringify(payload)
            });
        } else {
            // Simulated delay for demo mode
            await new Promise(r => setTimeout(r, 1200));
        }

        // Fill receipt modal
        const now = new Date();
        const formattedDate = now.toLocaleDateString(currentLang === 'ar' ? 'ar-JO' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });

        document.getElementById('receiptNumber').textContent = refId;
        document.getElementById('receiptStudentName').textContent = studentName;
        document.getElementById('receiptGradeName').textContent = selectedGrade;
        document.getElementById('receiptTaskName').textContent = taskName;
        document.getElementById('receiptFileName').textContent = `${fileName} (${fileSize})`;
        document.getElementById('receiptTimestamp').textContent = formattedDate;

        // Reset submit button state
        submitBtn.disabled = false;
        btnLoader.style.display = 'none';
        btnIcon.style.display = 'inline-block';

        // Show modal
        successModal.classList.add('active');

    } catch (err) {
        console.error(err);
        submitBtn.disabled = false;
        btnLoader.style.display = 'none';
        btnIcon.style.display = 'inline-block';
        showError(fileError, translations[currentLang].errUploadFailed);
    }
});

// Print Receipt
printReceiptBtn.addEventListener('click', () => {
    window.print();
});

// New Submission
newSubmissionBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
    reportForm.reset();
    resetFileInput();
    clearNameBtn.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Close modal on click outside
successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.classList.remove('active');
    }
});

// ==========================================
// 8. Teacher Setup Modal Listeners
// ==========================================
if (openTeacherModalBtn) {
    openTeacherModalBtn.addEventListener('click', () => {
        teacherModal.classList.add('active');
        const activeUrl = getActiveScriptUrl();
        if (teacherScriptUrlInput && activeUrl) {
            teacherScriptUrlInput.value = activeUrl;
        }
    });
}

function closeTeacherModal() {
    if (teacherModal) {
        teacherModal.classList.remove('active');
    }
}

if (closeTeacherModalBtn) closeTeacherModalBtn.addEventListener('click', closeTeacherModal);
if (closeTeacherModalBottomBtn) closeTeacherModalBottomBtn.addEventListener('click', closeTeacherModal);

if (teacherModal) {
    teacherModal.addEventListener('click', (e) => {
        if (e.target === teacherModal) closeTeacherModal();
    });
}

// Copy Apps Script code
if (copyScriptBtn) {
    copyScriptBtn.addEventListener('click', () => {
        const codeText = scriptCodeBlock.innerText;
        navigator.clipboard.writeText(codeText).then(() => {
            copyCodeText.textContent = "✅ تم النسخ بنجاح!";
            setTimeout(() => {
                copyCodeText.textContent = "نسخ الكود بالكامل";
            }, 2500);
        }).catch(() => {
            alert("يرجى تظليل الكود ونسخه يدوياً");
        });
    });
}

// Save & Test Teacher URL
if (saveTeacherUrlBtn && teacherScriptUrlInput) {
    saveTeacherUrlBtn.addEventListener('click', () => {
        const val = teacherScriptUrlInput.value.trim();
        if (!val || !val.startsWith('http')) {
            urlStatusMessage.className = 'url-status-message error';
            urlStatusMessage.textContent = '❌ يرجى إدخال رابط يبدأ بـ https://';
            return;
        }

        localStorage.setItem('portal_custom_script_url', val);
        urlStatusMessage.className = 'url-status-message success';
        urlStatusMessage.textContent = '✅ تم تفعيل الرابط بنجاح على هذا المتصفح! (لتطبيقه بشكل دائم لجميع الطلبة تذّكر وضعه في config.js أيضاً).';
    });
}

// ==========================================
// 9. Initialization on Page Load
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
    applyTheme(currentTheme);
});
