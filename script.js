/* =========================================
   1. 資料層 (Data Layer) - 你的履歷都在這改
   ========================================= */
const myExperienceData = [
    {
        period: "time - Present",
        title: "title",
        company: "company",
        desc: "This is description.",
        // 放照片網址
        photos: [
            "https://picsum.photos/600/400?random=1",
            "https://picsum.photos/600/400?random=2",
            "https://picsum.photos/600/400?random=3",
            "https://picsum.photos/600/400?random=4"
        ]
    },
    {
        period: "yyyy - yyyy",
        title: "title",
        company: "company",
        desc: "This is description.",
        photos: [
            "https://picsum.photos/600/400?random=5",
            "https://picsum.photos/600/400?random=6"
        ]
    },
    {
        period: "yyyy - yyyy",
        title: "title",
        company: "company",
        desc: "This is description.",
        photos: [
            "https://picsum.photos/600/400?random=7"
        ]
    }
];

/* =========================================
   2. 渲染層 (Render Layer) - 產生 HTML 組件
   ========================================= */
const timelineContainer = document.getElementById('timeline-container');

function renderTimeline() {
    let html = '';

    myExperienceData.forEach((item, index) => {
        // 產生照片堆疊的 HTML
        // 我們把資料的 index 存到 data-index 屬性，方便等下點擊時知道是哪一組
        let photosHtml = '';
        if (item.photos.length > 0) {
            photosHtml = `<div class="photo-zone" onclick="openLightbox(${index})">`;
            item.photos.forEach((photoUrl, pIndex) => {
                // 只渲染前 3 張，其他的隱藏 (CSS控制)
                photosHtml += `<img src="${photoUrl}" loading="lazy">`;
            });
            photosHtml += `</div>`;
        }

        // 組裝卡片 HTML
        html += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-card">
                    <div class="text-content">
                        <span class="date">${item.period}</span>
                        <h3>${item.title}</h3>
                        <h4>${item.company}</h4>
                        <p>${item.desc}</p>
                    </div>
                    ${photosHtml}
                </div>
            </div>
        `;
    });

    timelineContainer.innerHTML = html;
}

// 執行渲染
renderTimeline();


/* =========================================
   3. 互動層 (Interaction) - 進階燈箱邏輯
   ========================================= */
let currentGallery = []; // 當前那組照片的所有 URL
let currentIndex = 0;    // 目前看第幾張

const lightbox = document.getElementById('lightbox');
const mainImg = document.getElementById('lb-main-img');
const prevImg = document.getElementById('lb-prev-img');
const nextImg = document.getElementById('lb-next-img');
const caption = document.getElementById('lb-caption');

// 開啟燈箱 (由 HTML onclick 呼叫)
function openLightbox(dataIndex) {
    // 從資料源抓取那組照片
    const photos = myExperienceData[dataIndex].photos;
    if (!photos || photos.length === 0) return;

    currentGallery = photos;
    currentIndex = 0;
    
    updateLightboxView();
    lightbox.style.display = 'flex';
}

// 更新畫面 (中間大圖 + 左右預覽)
function updateLightboxView() {
    // 1. 設定中間大圖
    mainImg.src = currentGallery[currentIndex];
    
    // 2. 計算上一張的 index (循環)
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = currentGallery.length - 1;
    
    // 3. 計算下一張的 index (循環)
    let nextIndex = currentIndex + 1;
    if (nextIndex >= currentGallery.length) nextIndex = 0;

    // 4. 設定左右小圖
    // 如果只有一張照片，左右圖就隱藏或顯示同一張(視設計而定，這裡設為透明隱藏較好看)
    if (currentGallery.length > 1) {
        prevImg.src = currentGallery[prevIndex];
        nextImg.src = currentGallery[nextIndex];
        prevImg.style.opacity = "0.5";
        nextImg.style.opacity = "0.5";
    } else {
        prevImg.src = "";
        nextImg.src = "";
        prevImg.style.opacity = "0";
        nextImg.style.opacity = "0";
    }

    // 5. 更新文字
    caption.innerText = `${currentIndex + 1} / ${currentGallery.length}`;
}

// 切換圖片
function changeImage(direction) {
    if (currentGallery.length <= 1) return;

    currentIndex += direction;
    
    // 循環檢查
    if (currentIndex >= currentGallery.length) currentIndex = 0;
    else if (currentIndex < 0) currentIndex = currentGallery.length - 1;

    updateLightboxView();
}

// 關閉
function closeLightbox() {
    lightbox.style.display = 'none';
}

// 點擊背景關閉
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// 鍵盤支援
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') changeImage(-1);
        if (e.key === 'ArrowRight') changeImage(1);
    }
});