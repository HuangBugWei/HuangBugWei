/* =========================================
   1. 資料層 (Data Layer)
   ========================================= */
const myExperienceData = [
    {
        id: "consultant",
        isCurrent: true, // 標記為當前職位
        category: "Professional",
        period: "Oct 2025 — Present",
        title: "AI/MLOps Consultant",
        company: "InFocus Therapeutics, Inc. (USA)",
        desc: "Developing scalable MLOps workflows; executing large-scale virtual screening on cloud clusters.",
        // icons: ["fab fa-docker", "fas fa-server", "fab fa-python"],
        photos: []
    },
    {
        id: "ntu-ra",
        isCurrent: true, // 標記為當前職位
        category: "Research",
        period: "2023 — Present",
        title: "Postgraduate Researcher",
        company: "National Taiwan University (CAE)",
        desc: "Leading NSTC grant proposals; developing hierarchical RAG systems for construction code verification.",
        photos: []
    },
    {
        category: "Award",
        period: "2022 — 2024",
        title: "Global Winner: Best Use of Science",
        company: "NASA International Space Apps Challenge",
        desc: "Selected as the top project from 31,561 participants (5,327 teams). Invited to NASA HQ in 2024.",
        milestones: [
            { year: "2022", event: "Global Winner announcement." },
            { year: "2024", event: "Invited to NASA HQ (Washington D.C.) for celebration." }
        ],
        photos: [
            "https://i.imgur.com/example_nasa_1.jpg",
            "https://i.imgur.com/example_nasa_cert.jpg"
        ],
        links: [
            { label: "Watch Video", url: "https://youtu.be/EQQLN6Cgd-s?t=20", type: "video" }
        ]
    },
    {
        category: "Professional",
        period: "2025 — Present",
        title: "AI/MLOps Consultant (Part-Time)",
        company: "InFocus Therapeutics, Inc. (USA)",
        desc: "Developing scalable MLOps workflows and executing large-scale virtual screening on cloud clusters.",
        icons: ["fab fa-docker", "fas fa-server", "fab fa-python"],
        photos: ["https://i.imgur.com/example_consultant_screen.jpg"] // 建議放打碼後的分享螢幕截圖
    },
    {
        category: "Open Source",
        period: "2024",
        title: "Code Contribution: Transformers",
        company: "Hugging Face (130k+ Stars)",
        desc: "Merged PR #36759: Refactored DataCollator module for better maintainability.",
        photos: ["https://i.imgur.com/example_pr_merged.jpg"],
        links: [
            { label: "View PR", url: "https://github.com/huggingface/transformers/pull/36759", type: "github" }
        ]
    },
    {
        category: "Academic",
        period: "2025",
        title: "Oral Presentation: Hierarchical RAG",
        company: "ACMT Hsinchu, Taiwan",
        desc: "A hierarchical RAG to traceable construction specification checking.",
        photos: ["https://i.imgur.com/example_acmt_slide.jpg"]
    },
    {
        category: "Publication",
        period: "2025",
        title: "Journal: Automation in Construction",
        company: "Elsevier (Impact Factor: 10.3)",
        desc: "Deep Learning Without Human Labeling for On-site Rebar Instance Segmentation.",
        photos: ["https://i.imgur.com/example_journal_cover.jpg"],
        links: [{ label: "Read Paper", url: "https://doi.org/10.1016/j.autcon.2024.105953", type: "blue" }]
    },
    {
        category: "Education",
        period: "2021 — 2023",
        title: "M.S. in Civil Engineering (CAE)",
        company: "National Taiwan University",
        desc: "<b>Masterpiece Award</b> for Thesis. Specialized in Deep Learning & Digital Twin.",
        photos: ["https://i.imgur.com/example_ntu_grad.jpg"]
    }
];

/* =========================================
   2. 組件層 (Component Layer) 
   ========================================= */

// 【子組件：標籤】
const CurrentRolesBoxComponent = (currentItems) => {
    return `
        <div class="current-status-box">
            ${currentItems.map((item, index) => {
        const mediaHtml = MediaComponent(item, index);
        return `
                <div class="role-entry">
                    <div class="role-text">
                        <div class="card-header">
                            <span class="category-tag tag-${item.category.toLowerCase()}">${item.category}</span>
                            <span class="date-tag">${item.period}</span>
                        </div>
                        <h3>${item.title}</h3>
                        <p class="company">${item.company}</p>
                        <div class="desc">${item.desc}</div>
                    </div>
                    <!-- 關鍵：如果有媒體才渲染這個 div，否則文字會自動填滿 -->
                    ${mediaHtml ? `<div class="role-media">${mediaHtml}</div>` : ''}
                </div>
                ${index < currentItems.length - 1 ? '<hr class="role-divider">' : ''}
            `;
    }).join('')}
        </div>
    `;
};

const TagComponent = (category, period) => {
    const className = `tag-${category.toLowerCase().replace(' ', '-')}`;
    return `
        <div class="card-header">
            <span class="date-tag">${period}</span>
            <span class="category-tag ${className}">${category}</span>
        </div>
    `;
};

// 【子組件：按鈕群組】
const ButtonGroupComponent = (links) => {
    if (!links) return '';
    return `<div class="btn-group">` + links.map(l => {
        const style = l.type === 'video' ? 'btn-red' : (l.type === 'github' ? 'btn-dark' : 'btn-blue');
        const icon = l.type === 'video' ? 'fa-youtube' : (l.type === 'github' ? 'fa-github' : 'fa-link');
        return `<a href="${l.url}" target="_blank" class="custom-btn ${style}"><i class="fab ${icon}"></i> ${l.label}</a>`;
    }).join('') + `</div>`;
};

// 【子組件：媒體區 (照片堆疊或圖標)】
const MediaComponent = (item, index) => {
    const hasPhotos = item.photos && item.photos.length > 0;
    const hasIcons = item.icons && item.icons.length > 0;

    // 如果完全沒有媒體內容，直接回傳 null
    if (!hasPhotos && !hasIcons) return null;

    if (hasPhotos) {
        return `
            <div class="photo-zone" onclick="openLightbox(${index})">
                ${item.photos.map(p => `<img src="${p}" loading="lazy">`).join('')}
            </div>
        `;
    } else {
        return `<div class="icon-zone">${item.icons.map(ic => `<i class="${ic}"></i>`).join('')}</div>`;
    }
};

// 【核心組件：獨立事件項目】
// 這就是你說的獨立事件 Component，它組合了上面的子組件
const TimelineItemComponent = (item, index) => {
    const mediaHtml = MediaComponent(item, index);
    return `
        <div class="timeline-item" id="item-${item.id}">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
                <div class="text-content">
                    ${TagComponent(item.category, item.period)}
                    <h3>${item.title}</h3>
                    <h4>${item.company}</h4>
                    <div class="desc">${item.desc}</div>
                    ${item.milestones ? `<ul class="sub-timeline">${item.milestones.map(m => `<li><strong>${m.year}:</strong> ${m.event}</li>`).join('')}</ul>` : ''}
                    ${ButtonGroupComponent(item.links)}
                </div>
                ${mediaHtml ? `<div class="item-media">${mediaHtml}</div>` : ''}
            </div>
        </div>
    `;
};

/* =========================================
   3. 渲染與控制層 (Controller)
   ========================================= */
function initApp() {
    const currentContainer = document.getElementById('current-roles-box');
    const timelineContainer = document.getElementById('timeline-container');

    // 1. 篩選當前職位
    const currentItems = myExperienceData.filter(item => item.isCurrent);

    // 2. 呼叫整合型組件
    currentContainer.innerHTML = CurrentRolesBoxComponent(currentItems);

    // 3. 渲染下方的時間軸 (不含當前職位)
    const historyItems = myExperienceData.filter(item => !item.isCurrent);
    timelineContainer.innerHTML = historyItems.map((item, index) =>
        TimelineItemComponent(item, index + currentItems.length) // 修正 index 偏移
    ).join('');
}

initApp();

// --- 燈箱邏輯 (保持獨立) ---
let currentGallery = [];
let currentIndex = 0;
const lb = document.getElementById('lightbox');
const mainImg = document.getElementById('lb-main-img');
const prevImg = document.getElementById('lb-prev-img');
const nextImg = document.getElementById('lb-next-img');
const caption = document.getElementById('lb-caption');

function openLightbox(idx) {
    currentGallery = myExperienceData[idx].photos;
    currentIndex = 0;
    updateView();
    lb.style.display = 'flex';
}

function updateView() {
    mainImg.src = currentGallery[currentIndex];
    let p = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    let n = (currentIndex + 1) % currentGallery.length;
    prevImg.src = currentGallery.length > 1 ? currentGallery[p] : "";
    nextImg.src = currentGallery.length > 1 ? currentGallery[n] : "";
    caption.innerText = `${currentIndex + 1} / ${currentGallery.length}`;
}

function changeImage(d) {
    if (currentGallery.length <= 1) return;
    currentIndex = (currentIndex + d + currentGallery.length) % currentGallery.length;
    updateView();
}

function closeLightbox() { lb.style.display = 'none'; }