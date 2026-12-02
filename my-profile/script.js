
// ==========================================
// 1. ระบบทักทายผู้เข้าชมเว็บไซต์ (เดิม)
// ==========================================
const welcomeMessage = document.getElementById('welcomeMessage');

if (welcomeMessage) {
    const visitorName = prompt('กรุณากรอกชื่อของคุณ');

    if (visitorName && visitorName.trim() !== '') {
        welcomeMessage.textContent =
            `ยินดีต้อนรับคุณ ${visitorName.trim()} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;
    } else {
        welcomeMessage.textContent =
            'ยินดีต้อนรับเข้าสู่เว็บไซต์ Portfolio ของฉัน';
    }
}


// ==========================================
// 2. ระบบทักทายเจ้าของเว็บไซต์เดิม (เดิม)
// ==========================================
const greetButton = document.getElementById('greetButton');
const greetMessage = document.getElementById('greetMessage');

if (greetButton && greetMessage) {
    greetButton.addEventListener('click', () => {
        greetMessage.textContent = 'ยินดีต้อนรับ แน็ค!';
        greetMessage.hidden = false;
    });
}


// ==========================================
// 3. ระบบประมาณการค่าบริการพัฒนาเว็บไซต์ (เดิม)
// ==========================================
const estimateButton = document.getElementById('estimateButton');
const estimateResult = document.getElementById('estimateResult');

const pricePerPage = 500;

if (estimateButton && estimateResult) {
    estimateButton.addEventListener('click', () => {
        const pageInput = prompt('ต้องการพัฒนาเว็บไซต์จำนวนกี่หน้า?');

        if (pageInput === null) {
            return;
        }

        const pageCount = Number(pageInput.trim());

        if (pageInput.trim() === '' ||
            !Number.isInteger(pageCount) ||
            pageCount <= 0) {

            estimateResult.textContent =
                'กรุณากรอกจำนวนหน้าเป็นจำนวนเต็มมากกว่า 0';

            estimateResult.hidden = false;
            return;
        }

        const totalCost = pageCount * pricePerPage;

        estimateResult.textContent =
            `จำนวน ${pageCount} หน้า รวมค่าบริการ ${totalCost.toLocaleString('th-TH')} บาท`;

        estimateResult.hidden = false;
    });
}


// ==========================================
// 4. ระบบสลับ Light Mode / Dark Mode
// ==========================================
const themeToggleBtn = document.getElementById('themeToggle');

function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'dark'); // ค่าเริ่มต้นเป็น dark ตามดีไซน์เดิม

    setTheme(initialTheme);
}

function setTheme(theme) {
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-label', 'สลับเป็นโหมดมืด (Dark Mode)');
            themeToggleBtn.title = 'เปลี่ยนเป็น Dark Mode';
        }
    } else {
        document.documentElement.removeAttribute('data-theme');
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-label', 'สลับเป็นโหมดสว่าง (Light Mode)');
            themeToggleBtn.title = 'เปลี่ยนเป็น Light Mode';
        }
    }
    localStorage.setItem('portfolio-theme', theme);
}

if (themeToggleBtn) {
    initTheme();

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });
} else {
    initTheme();
}


// ==========================================
// 5. ระบบแบบฟอร์มติดต่อ (Contact Form) และตรวจสอบข้อมูล
// ==========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    const statusBox = document.getElementById('contactStatus');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // ฟังก์ชันตรวจสอบรูปแบบอีเมล
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return emailRegex.test(email);
    }

    // ฟังก์ชันตรวจสอบแต่ละฟิลด์
    function validateField(input, errorElement, validationFn, errorMessage) {
        const val = input.value.trim();
        const isValid = validationFn(val);

        if (!isValid) {
            input.classList.add('is-invalid');
            input.classList.remove('is-valid');
            errorElement.textContent = errorMessage;
            return false;
        } else {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            errorElement.textContent = '';
            return true;
        }
    }

    function checkName() {
        return validateField(
            nameInput,
            nameError,
            val => val.length >= 2,
            'กรุณากรอกชื่อ-นามสกุลของคุณ (อย่างน้อย 2 ตัวอักษร)'
        );
    }

    function checkEmail() {
        return validateField(
            emailInput,
            emailError,
            val => isValidEmail(val),
            'กรุณากรอกอีเมลให้ถูกต้อง เช่น name@example.com'
        );
    }

    function checkSubject() {
        return validateField(
            subjectInput,
            subjectError,
            val => val.length >= 3,
            'กรุณากรอกหัวข้อเรื่องที่ต้องการติดต่อ (อย่างน้อย 3 ตัวอักษร)'
        );
    }

    function checkMessage() {
        return validateField(
            messageInput,
            messageError,
            val => val.length >= 10,
            'กรุณากรอกข้อความอย่างน้อย 10 ตัวอักษร'
        );
    }

    // ตรวจสอบแบบ Real-time เมื่อผู้ใช้พิมพ์หรือออกจากช่องกรอก
    nameInput.addEventListener('input', () => {
        if (nameInput.classList.contains('is-invalid')) checkName();
    });
    nameInput.addEventListener('blur', checkName);

    emailInput.addEventListener('input', () => {
        if (emailInput.classList.contains('is-invalid')) checkEmail();
    });
    emailInput.addEventListener('blur', checkEmail);

    subjectInput.addEventListener('input', () => {
        if (subjectInput.classList.contains('is-invalid')) checkSubject();
    });
    subjectInput.addEventListener('blur', checkSubject);

    messageInput.addEventListener('input', () => {
        if (messageInput.classList.contains('is-invalid')) checkMessage();
    });
    messageInput.addEventListener('blur', checkMessage);

    // ตรวจสอบข้อมูลเมื่อกดยื่นแบบฟอร์มและส่งข้อมูลผ่าน Formspree
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const isNameValid = checkName();
        const isEmailValid = checkEmail();
        const isSubjectValid = checkSubject();
        const isMessageValid = checkMessage();

        const isFormValid = isNameValid && isEmailValid && isSubjectValid && isMessageValid;

        if (!isFormValid) {
            // โฟกัสฟิลด์แรกที่กรอกไม่ถูกต้อง
            if (!isNameValid) nameInput.focus();
            else if (!isEmailValid) emailInput.focus();
            else if (!isSubjectValid) subjectInput.focus();
            else if (!isMessageValid) messageInput.focus();

            statusBox.hidden = false;
            statusBox.className = 'form-status is-error';
            statusBox.textContent = 'กรุณากรอกข้อมูลให้ถูกต้องครบถ้วนตามที่ระบุด้านบน';
            return;
        }

        // สถานะกำลังส่ง
        const submitBtn = document.getElementById('contactSubmit');
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>กำลังส่งข้อความ...</span><span aria-hidden="true">⏳</span>';
        }

        statusBox.hidden = false;
        statusBox.className = 'form-status';
        statusBox.textContent = 'กำลังส่งข้อมูลไปยังอีเมลของคุณ... กรุณารอสักครู่';

        const formData = new FormData(contactForm);

        try {
            const response = await fetch('https://formspree.io/f/xqpqgebg', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                const senderName = nameInput.value.trim();
                statusBox.hidden = false;
                statusBox.className = 'form-status is-success';
                statusBox.textContent = `✓ ส่งข้อความเรียบร้อยแล้ว! ข้อมูลได้ถูกส่งตรงไปยังอีเมลเรียบร้อยแล้วครับ ขอบคุณคุณ ${senderName} ที่ติดต่อเข้ามา`;

                // รีเซ็ตแบบฟอร์มและล้างสถานะฟิลด์
                contactForm.reset();
                [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                    input.classList.remove('is-valid');
                    input.classList.remove('is-invalid');
                });
            } else {
                const data = await response.json().catch(() => ({}));
                statusBox.hidden = false;
                statusBox.className = 'form-status is-error';
                if (data && data.errors && data.errors.length > 0) {
                    statusBox.textContent = 'เกิดข้อผิดพลาด: ' + data.errors.map(err => err.message).join(', ');
                } else {
                    statusBox.textContent = 'ไม่สามารถส่งข้อความได้ กรุณาลองใหม่อีกครั้ง หรือติดต่อทางอีเมลโดยตรงครับ';
                }
            }
        } catch (error) {
            statusBox.hidden = false;
            statusBox.className = 'form-status is-error';
            statusBox.textContent = 'เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่อีกครั้งครับ';
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
            }
            statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            setTimeout(() => {
                if (statusBox.classList.contains('is-success')) {
                    statusBox.hidden = true;
                }
            }, 8000);
        }
    });
}


// ==========================================
// 6. ระบบแบบฟอร์มสมัครสมาชิก (Register Form)
// ==========================================
const registerForm = document.getElementById('registerForm');
const registerStatus = document.getElementById('registerStatus');

if (registerForm && registerStatus) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(registerForm);
        const fullName = (formData.get('fullName') || '').toString().trim();
        const email = (formData.get('email') || '').toString().trim();
        const phone = (formData.get('phone') || '').toString().trim();
        const birthDate = (formData.get('birthDate') || '').toString().trim();
        const gender = (formData.get('gender') || 'ไม่ระบุ').toString();
        const hobbies = formData.getAll('hobbies').map(item => item.toString());
        const education = (formData.get('education') || '').toString();

        registerStatus.replaceChildren();

        const title = document.createElement('strong');
        title.textContent = `✓ สมัครสมาชิกสำเร็จ! ยินดีต้อนรับคุณ ${fullName}`;
        registerStatus.appendChild(title);

        const summaryList = document.createElement('ul');
        summaryList.className = 'register-summary-list';

        const summaryItems = [
            `อีเมล: ${email}`,
            `เบอร์โทรศัพท์: ${phone}`,
            `วันเดือนปีเกิด: ${birthDate}`,
            `เพศ: ${gender}`,
            `งานอดิเรก: ${hobbies.length > 0 ? hobbies.join(', ') : 'ไม่ได้ระบุ'}`,
            `ระดับการศึกษา: ${education}`
        ];

        summaryItems.forEach((text) => {
            const li = document.createElement('li');
            li.textContent = text;
            summaryList.appendChild(li);
        });

        registerStatus.appendChild(summaryList);
        registerStatus.className = 'form-status is-success';
        registerStatus.hidden = false;
        registerStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    registerForm.addEventListener('reset', () => {
        registerStatus.hidden = true;
        registerStatus.className = 'form-status';
        registerStatus.replaceChildren();
    });
}
