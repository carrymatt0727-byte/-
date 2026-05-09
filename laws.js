// Mock Data for Lanyun Law Database
const lawData = [
    {
        id: 1,
        title: "嵐雲市刑法",
        category: "criminal",
        categoryName: "刑事法規",
        date: "2024-05-12",
        description: "規範嵐雲市內犯罪行為及其處罰之基本法律。本法旨在保護法益，維持社會秩序，並確保罪刑法定原則之實現。",
        articles: 356
    },
    {
        id: 2,
        title: "嵐雲市民事訴訟法",
        category: "civil",
        categoryName: "民事法規",
        date: "2023-11-20",
        description: "規定民事訴訟程序之進行，保障人民私權，確保法院公正、迅速地解決民事紛爭。",
        articles: 632
    },
    {
        id: 3,
        title: "嵐雲市行政程序法",
        category: "administrative",
        categoryName: "行政法規",
        date: "2022-08-15",
        description: "為使行政行為遵循公正、公開與民主之程序，確保依法行政之原則，以保障人民權益，提高行政效能。",
        articles: 175
    },
    {
        id: 4,
        title: "嵐雲市資訊安全管理條例",
        category: "special",
        categoryName: "特別法",
        date: "2025-01-10",
        description: "為建立安全可信賴之資訊環境，防範資訊安全威脅，確保州級機關與關鍵基礎設施之資訊安全。",
        articles: 42
    },
    {
        id: 5,
        title: "嵐雲市刑事訴訟法",
        category: "criminal",
        categoryName: "刑事法規",
        date: "2024-02-28",
        description: "規範國家追訴、處罰犯罪之程序，旨在發見真實，兼顧人權保障，確保程序之合法與正當。",
        articles: 512
    },
    {
        id: 6,
        title: "嵐雲市民法",
        category: "civil",
        categoryName: "民事法規",
        date: "2021-06-05",
        description: "規範私人之間財產及身分關係之基本法律，涵蓋總則、債、物權、親屬及繼承等編。",
        articles: 1225
    },
    {
        id: 7,
        title: "嵐雲市檢察機關辦案準則",
        category: "administrative",
        categoryName: "行政法規",
        date: "2025-04-01",
        description: "規範檢察官辦理刑事案件之作業流程與注意事項，確保檢察權之妥適行使。",
        articles: 89
    },
    {
        id: 8,
        title: "嵐雲市反洗錢及打擊資恐法",
        category: "special",
        categoryName: "特別法",
        date: "2023-09-12",
        description: "為防制洗錢，打擊資助恐怖主義行為，健全金融秩序，促進國際合作而制定。",
        articles: 68
    }
];

// Logic for laws.html
const lawGrid = document.getElementById('lawGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const resultsCount = document.getElementById('resultsCount');

// Map category to CSS class (if needed, otherwise we just use inline styles in the card)
const categoryClassMap = {
    'criminal': 'tag-criminal',
    'civil': 'tag-civil',
    'administrative': 'tag-admin',
    'special': 'tag-special'
};

// Render Law Cards
function renderLaws(laws) {
    if (!lawGrid) return; // Exit if not on laws.html

    lawGrid.innerHTML = '';
    
    if (laws.length === 0) {
        lawGrid.innerHTML = \`
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <i class="fa-solid fa-folder-open" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>找不到符合的法規資料</p>
            </div>
        \`;
        if (resultsCount) resultsCount.textContent = \`0 筆資料\`;
        return;
    }

    if (resultsCount) resultsCount.textContent = \`\${laws.length} 筆資料\`;

    laws.forEach((law, index) => {
        const card = document.createElement('div');
        
        // Inline styles or classes for card. Reusing styles from styles.css where possible.
        card.style.cssText = \`
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: var(--border-radius-md);
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            transition: transform 0.2s, box-shadow 0.2s;
            cursor: pointer;
            opacity: 0;
            animation: fadeIn 0.4s ease forwards \${index * 0.05}s;
        \`;
        
        // Add hover effect via JS or a simple class
        card.className = 'law-card-interactive'; 
        
        card.innerHTML = \`
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <span style="font-size: 0.75rem; font-weight: 600; padding: 4px 10px; border-radius: 9999px; background-color: rgba(59, 130, 246, 0.1); color: var(--primary-color);">\${law.categoryName}</span>
                <span style="color: var(--text-muted); font-size: 0.8rem;">\${law.date}</span>
            </div>
            <h4 style="font-size: 1.1rem; font-weight: 600; line-height: 1.4; color: var(--text-primary);">\${law.title}</h4>
            <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.5; flex-grow: 1; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">\${law.description}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1rem; margin-top: 0.5rem;">
                <span style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 6px;">
                    <i class="fa-regular fa-file-lines"></i> 共 \${law.articles} 條
                </span>
                <a href="article.html?id=\${law.id}" style="color: var(--primary-color); font-size: 0.9rem; font-weight: 500; text-decoration: none; display: flex; align-items: center; gap: 4px;">檢視全文 <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        \`;

        // Click on card routes to article
        card.addEventListener('click', (e) => {
            if(e.target.tagName !== 'A') {
                window.location.href = \`article.html?id=\${law.id}\`;
            }
        });
        
        lawGrid.appendChild(card);
    });
}

// Add CSS for interactive card dynamically
const style = document.createElement('style');
style.textContent = \`
    .law-card-interactive:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        border-color: var(--primary-color);
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
\`;
document.head.appendChild(style);


// Filter and Search Logic
let currentCategory = 'all';
let searchQuery = '';

function filterAndRender() {
    const filtered = lawData.filter(law => {
        const matchesCategory = currentCategory === 'all' || law.category === currentCategory;
        const matchesSearch = law.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              law.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    
    renderLaws(filtered);
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        filterAndRender();
    });
}

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.style.backgroundColor = 'transparent';
                b.style.color = 'var(--text-secondary)';
            });
            btn.classList.add('active');
            btn.style.backgroundColor = 'var(--primary-color)';
            btn.style.color = 'white';
            
            // Update category and render
            currentCategory = btn.getAttribute('data-category');
            filterAndRender();
        });
    });
}

// Initial Render on laws.html
if (lawGrid) {
    renderLaws(lawData);
}
