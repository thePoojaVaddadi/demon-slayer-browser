// Pooja's Demon Slayer Browser JavaScript
'use strict';

// Browser state management
let browserState = {
    demonsSlain: parseInt(localStorage.getItem('demonsSlain') || '0'),
    history: JSON.parse(localStorage.getItem('browserHistory') || '[]'),
    bookmarks: JSON.parse(localStorage.getItem('bookmarks') || '[]'),
    currentUrl: '',
    tabs: []
};

// Breathing techniques database
const breathingTechniques = {
    Water: ['Surface Slash', 'Water Wheel', 'Flowing Dance', 'Striking Tide', 'Blessed Rain'],
    Flame: ['Unknowing Fire', 'Rising Sun', 'Blazing Universe', 'Flame Tiger', 'Rengoku'],
    Thunder: ['Thunderclap and Flash', 'Rice Spirit', 'Thunder Swarm', 'Heat Lightning'],
    Stone: ['Serpentinite Bipolar', 'Upper Smash', 'Stone Skin', 'Volcanic Rock'],
    Wind: ['Dust Whirlwind', 'Claws-Purifying', 'Storm Wind Tree', 'Rising Dust'],
    Love: ['First Love', 'Love Pangs', 'Catlove Shower', 'Swaying Love']
};

// DOM elements
const elements = {
    addressBar: document.getElementById('addressBar'),
    searchBox: document.getElementById('searchBox'),
    startPage: document.getElementById('startPage'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    statusText: document.getElementById('statusText'),
    backBtn: document.getElementById('backBtn'),
    forwardBtn: document.getElementById('forwardBtn'),
    refreshBtn: document.getElementById('refreshBtn'),
    homeBtn: document.getElementById('homeBtn'),
    goBtn: document.getElementById('goBtn'),
    demonCount: document.getElementById('demonCount'),
    sslIndicator: document.getElementById('sslIndicator'),
    searchButton: document.getElementById('searchButton')
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeBrowser();
});

function initializeBrowser() {
    updateDemonCount();
    setupEventListeners();
    updateTimeBasedGreeting();
    setupKeyboardShortcuts();
    
    // Performance monitoring simulation
    setInterval(() => {
        const memoryUsage = Math.floor(Math.random() * 50) + 100;
        const memEl = document.getElementById('memoryUsage');
        if (memEl) {
            memEl.textContent = `💾 ${memoryUsage}MB`;
        }
    }, 5000);
}

// Core functions
function getRandomTechnique(breathingType) {
    const techniques = breathingTechniques[breathingType] || ['Basic Attack'];
    return techniques[Math.floor(Math.random() * techniques.length)];
}

function processUrl(input) {
    if (!input) return '';
    
    // Check if it's a valid URL
    try {
        new URL(input);
        return input;
    } catch {
        // If it contains a dot and no spaces, treat as URL
        if (input.includes('.') && !input.includes(' ')) {
            return input.startsWith('http') ? input : 'https://' + input;
        }
        // Otherwise, search on Google
        return 'https://www.google.com/search?q=' + encodeURIComponent(input);
    }
}

function navigate(url, technique = null) {
    if (!url) return;
    
    const processedUrl = processUrl(url);
    elements.addressBar.value = processedUrl;
    
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // Open in new tab/window
        window.open(processedUrl, '_blank');
        
        // Update state
        addToHistory(processedUrl, technique);
        slayDemon();
        
        // Update status
        const hostname = new URL(processedUrl).hostname;
        const techniqueMsg = technique ? ` using ${technique} Breathing - ${getRandomTechnique(technique)}` : '';
        elements.statusText.textContent = `🗡️ Demon hunted at ${hostname}${techniqueMsg}`;
        
    }, 500);
}

function slayDemon() {
    browserState.demonsSlain++;
    updateDemonCount();
    saveState();
}

function updateDemonCount() {
    elements.demonCount.textContent = `Demons Slain: ${browserState.demonsSlain}`;
}

function addToHistory(url, technique) {
    browserState.history.push({
        url: url,
        timestamp: new Date().toISOString(),
        technique: technique
    });
    
    // Keep only last 100 entries
    if (browserState.history.length > 100) {
        browserState.history = browserState.history.slice(-100);
    }
    
    browserState.currentUrl = url;
    saveState();
}

function saveState() {
    localStorage.setItem('demonsSlain', browserState.demonsSlain.toString());
    localStorage.setItem('browserHistory', JSON.stringify(browserState.history));
    localStorage.setItem('bookmarks', JSON.stringify(browserState.bookmarks));
}

function showLoading() {
    const loadingMessages = [
        '🗡️ Preparing Breathing Technique...',
        '⚔️ Channeling Demon Slaying Power...',
        '🔥 Igniting Blade Energy...',
        '💨 Focusing Total Concentration...'
    ];
    
    const msg = loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
    document.querySelector('.loading-text').textContent = msg;
    elements.loadingOverlay.style.display = 'flex';
}

function hideLoading() {
    elements.loadingOverlay.style.display = 'none';
}

function goHome() {
    elements.addressBar.value = '';
    elements.statusText.textContent = 'Hashira Pooja returns to headquarters - Ready for next mission 🏯';
}

// Event Listeners
function setupEventListeners() {
    // Navigation buttons
    elements.backBtn?.addEventListener('click', () => {
        window.history.back();
    });
    
    elements.forwardBtn?.addEventListener('click', () => {
        window.history.forward();
    });
    
    elements.refreshBtn?.addEventListener('click', () => {
        if (browserState.currentUrl) {
            navigate(browserState.currentUrl);
        }
    });
    
    elements.homeBtn?.addEventListener('click', goHome);
    
    // Go button
    elements.goBtn?.addEventListener('click', () => {
        const url = elements.addressBar.value.trim();
        if (url) navigate(url);
    });
    
    // Address bar enter key
    elements.addressBar?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const url = elements.addressBar.value.trim();
            if (url) navigate(url);
        }
    });
    
    // Search functionality
    elements.searchButton?.addEventListener('click', performSearch);
    elements.searchBox?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    // Technique cards
    document.querySelectorAll('.technique-card').forEach(card => {
        card.addEventListener('click', () => {
            const url = card.getAttribute('data-url');
            const technique = card.getAttribute('data-technique');
            navigate(url, technique);
        });
        
        card.addEventListener('mouseenter', () => {
            const technique = card.getAttribute('data-technique');
            const form = getRandomTechnique(technique);
            elements.statusText.textContent = `🗡️ Pooja prepares ${technique} Breathing - ${form}`;
        });
        
        card.addEventListener('mouseleave', () => {
            updateTimeBasedGreeting();
        });
    });
    
    // Window controls
    document.querySelector('.minimize-btn')?.addEventListener('click', () => {
        showPopup('Minimize', 'Window would minimize in a desktop application');
    });
    
    document.querySelector('.maximize-btn')?.addEventListener('click', () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            document.documentElement.requestFullscreen().catch(() => {
                showPopup('Fullscreen', 'Fullscreen not available');
            });
        }
    });
    
    document.querySelector('.close-btn')?.addEventListener('click', () => {
        if (confirm('End your demon hunting session?')) {
            window.close();
        }
    });
    
    // Tool buttons
    document.getElementById('bookmarkBtn')?.addEventListener('click', () => {
        if (browserState.currentUrl) {
            browserState.bookmarks.push({
                url: browserState.currentUrl,
                title: 'Bookmarked Site',
                date: new Date().toISOString()
            });
            saveState();
            showPopup('Bookmarked!', 'Site added to your arsenal');
        } else {
            showPopup('Bookmarks', 'Navigate to a site first');
        }
    });
    
    document.getElementById('historyBtn')?.addEventListener('click', showHistory);
    document.getElementById('downloadsBtn')?.addEventListener('click', () => {
        showPopup('Arsenal', 'Download management coming soon');
    });
    document.getElementById('settingsBtn')?.addEventListener('click', () => {
        showPopup('Settings', 'Configuration options coming soon');
    });
    
    // Tab functionality
    document.querySelector('.tab-close')?.addEventListener('click', (e) => {
        e.stopPropagation();
        goHome();
    });
    
    document.getElementById('newTabBtn')?.addEventListener('click', () => {
        window.open(window.location.href, '_blank');
    });
}

function performSearch() {
    const query = elements.searchBox.value.trim();
    if (query) {
        navigate(query, 'Water');
        elements.searchBox.value = '';
    }
}

function showHistory() {
    if (browserState.history.length === 0) {
        showPopup('Battle History', 'No battles fought yet!');
        return;
    }
    
    let historyList = browserState.history.slice(-10).reverse().map(entry => {
        const date = new Date(entry.timestamp).toLocaleString();
        return `${entry.url.substring(0, 50)}... - ${date}`;
    }).join('\n');
    
    showPopup('Battle History', historyList);
}

function showPopup(title, message) {
    document.getElementById('popupTitle').textContent = title;
    document.getElementById('popupMessage').textContent = message;
    document.getElementById('popupOverlay').style.display = 'flex';
}

function closePopup() {
    document.getElementById('popupOverlay').style.display = 'none';
}

// Make closePopup globally available
window.closePopup = closePopup;

function updateTimeBasedGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour < 6) greeting = '🌙 Night patrol active';
    else if (hour < 12) greeting = '🌅 Morning training begins';
    else if (hour < 18) greeting = '☀️ Daytime missions ready';
    else greeting = '🌆 Evening demon hunt starts';
    
    elements.statusText.textContent = `${greeting}, Hashira Pooja - Ready for demon hunting 🗡️`;
}

// Keyboard shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'l':
                    e.preventDefault();
                    elements.addressBar?.focus();
                    elements.addressBar?.select();
                    break;
                case 't':
                    e.preventDefault();
                    window.open(window.location.href, '_blank');
                    break;
                case 'w':
                    e.preventDefault();
                    goHome();
                    break;
                case 'b':
                    e.preventDefault();
                    document.getElementById('bookmarkBtn')?.click();
                    break;
                case 'h':
                    e.preventDefault();
                    document.getElementById('historyBtn')?.click();
                    break;
            }
        }
    });
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 
                       'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        browserState.demonsSlain += 100;
        updateDemonCount();
        showPopup('🔥 SECRET UNLOCKED!', 'Hinokami Kagura activated! +100 demons slain!');
        konamiCode = [];
    }
});