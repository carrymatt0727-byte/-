// Mock Data for News (Similar to ROCA Google Site)
const newsData = [
    { date: "114-05-09", title: "公告實施「嵐雲市法制委員會組織法」", link: "laws.html" },
    { date: "114-04-20", title: "公告增訂刑法第五條第三項", link: "article.html?id=1" },
    { date: "114-03-15", title: "公告修訂刑事訴訟法第一章總則", link: "article.html?id=5" },
    { date: "114-02-01", title: "公告增訂刑法第十六條第二項（干擾司法活動）", link: "article.html?id=1" },
    { date: "113-12-10", title: "公告司法官特考第113-2期第一試成績", link: "#" },
    { date: "113-11-05", title: "公告實施伺服器與資訊安全管理法", link: "article.html?id=4" },
    { date: "113-09-01", title: "嵐雲法規資料庫正式啟用，並公布首批核心法規", link: "index.html" },
];

// DOM Elements
const newsList = document.getElementById('newsList');
const themeToggle = document.querySelector('.theme-toggle');

// Render News List
if (newsList) {
    newsList.innerHTML = '';
    
    newsData.forEach((news) => {
        const item = document.createElement('div');
        item.className = 'news-item';
        
        item.innerHTML = \`
            <span class="news-date">\${news.date}</span>
            <a href="\${news.link}" class="news-link">\${news.title}</a>
        \`;
        
        newsList.appendChild(item);
    });
}

// Theme Toggle Logic
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
} else if (!systemPrefersDark) {
    document.documentElement.setAttribute('data-theme', 'light');
}

function updateThemeIcon() {
    if (!themeToggle) return;
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const icon = themeToggle.querySelector('i');
    if (currentTheme === 'light') {
        icon.className = 'fa-solid fa-moon';
    } else {
        icon.className = 'fa-solid fa-sun';
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon();
    });
}

// Initial Setup
updateThemeIcon();
