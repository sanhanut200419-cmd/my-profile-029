
// ระบบทักทายผู้เข้าชมเว็บไซต์
const welcomeMessage = document.getElementById('welcomeMessage');

const visitorName = prompt('กรุณากรอกชื่อของคุณ');

if (visitorName && visitorName.trim() !== '') {
    welcomeMessage.textContent =
        `ยินดีต้อนรับคุณ ${visitorName.trim()} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;
} else {
    welcomeMessage.textContent =
        'ยินดีต้อนรับเข้าสู่เว็บไซต์ Portfolio ของฉัน';
}


// ระบบทักทายเจ้าของเว็บไซต์เดิม
const greetButton = document.getElementById('greetButton');
const greetMessage = document.getElementById('greetMessage');

greetButton.addEventListener('click', () => {
    greetMessage.textContent = 'ยินดีต้อนรับ แน็ค!';
    greetMessage.hidden = false;
});


// ระบบประมาณการค่าบริการพัฒนาเว็บไซต์
const estimateButton = document.getElementById('estimateButton');
const estimateResult = document.getElementById('estimateResult');

const pricePerPage = 500;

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
