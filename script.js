// 1. 資料庫：語言與動物
const i18n = {
    'zh-TW': { hello: "你好，世界！", sub: "很高興見到你。", touch: "呼嚕呼嚕～" },
    'en': { hello: "Hello, World!", sub: "So glad to see you.", touch: "Purr purr..." },
    'jp': { hello: "こんにちは、世界！", sub: "お会いできて嬉しいです。", touch: "ゴロゴロ..." },
    'kr': { hello: "안녕하세요, 세상!", sub: "만나서 반가워요.", touch: "가르랑..." },
    'meow': { hello: "Meow Meow!", sub: "Purr... Meow World!", touch: "MEOW!!" }
};

const pets = {
    'cat': '🐱',
    'dog': '🐶',
    'rabbit': '🐰',
    'fox': '🦊'
};

// 2. DOM 元素
const greetingEl = document.getElementById('greeting');
const subEl = document.getElementById('sub-message');
const petIcon = document.getElementById('pet-icon');
const petStage = document.getElementById('pet-stage');
const langSelect = document.getElementById('lang-select');
const petSelect = document.getElementById('pet-select');

// 3. 狀態變數
let currentLang = localStorage.getItem('myLang') || 'zh-TW';
let currentPet = localStorage.getItem('myPet') || 'cat';
let typingTimeout; // 用來防止快速切換時文字重疊

// 4. 強大功能：時間感知 (Time Aware)
function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return " (早安)";
    if (hour >= 12 && hour < 18) return " (午安)";
    return " (晚安)";
}

// 5. 核心功能：打字機特效
function typeText(element, text, speed = 50) {
    element.innerHTML = '';
    let i = 0;
    
    // 清除舊的計時器
    if (element.dataset.typing) clearTimeout(element.dataset.typing);

    function run() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            // 將計時器 ID 綁定到元素上，方便取消
            const id = setTimeout(run, speed);
            element.dataset.typing = id;
        }
    }
    run();
}

// 6. 更新畫面主邏輯
function render() {
    // 設定下拉選單的值
    langSelect.value = currentLang;
    petSelect.value = currentPet;

    // 更新動物圖示
    petIcon.innerText = pets[currentPet];

    // 取得文字並處理
    const data = i18n[currentLang];
    // 如果不是貓語模式，加上時間問候
    const timeSuffix = (currentLang === 'meow') ? '' : getTimeGreeting(); 
    
    // 執行打字動畫
    typeText(greetingEl, data.hello + timeSuffix);
    subEl.innerText = data.sub;

    // 儲存設定
    localStorage.setItem('myLang', currentLang);
    localStorage.setItem('myPet', currentPet);
}

// 7. 互動功能：摸摸小動物
petStage.addEventListener('click', () => {
    // 1. 添加 CSS 動畫 class
    petIcon.classList.remove('happy'); // 重置動畫
    void petIcon.offsetWidth; // 強制瀏覽器重繪 (Reflow)
    petIcon.classList.add('happy');

    // 2. 修改文字為互動反應
    const touchText = i18n[currentLang].touch;
    subEl.innerText = `❤️ ${touchText} ❤️`;
    subEl.style.color = '#ffaa80';

    // 3. 幾秒後恢復原狀
    setTimeout(() => {
        subEl.innerText = i18n[currentLang].sub;
        subEl.style.color = '#888';
    }, 1500);
});

// 8. 事件監聽
langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    render();
});

petSelect.addEventListener('change', (e) => {
    currentPet = e.target.value;
    render();
});

// 初始化
document.addEventListener('DOMContentLoaded', render);