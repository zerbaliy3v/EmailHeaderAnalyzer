// CTI Azerbaijan - Cyber Threat Intelligence Platform JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initThemeToggle();
    initDashboard();
    initIOCAnalysis();
    initAPIIntegrations();
    initNotifications();
    initSearch();
});

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => section.classList.remove('active'));
            
            // Show target section
            const targetSection = this.getAttribute('data-section');
            document.getElementById(targetSection).classList.add('active');
            
            // Close mobile sidebar
            if (window.innerWidth <= 1024) {
                sidebar.classList.remove('active');
            }
        });
    });

    // Sidebar toggle for desktop
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }

    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', function() {
        if (this.checked) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Dashboard Initialization
function initDashboard() {
    initCharts();
    initLiveFeed();
    initRecentUpdates();
    simulateRealTimeUpdates();
}

// Charts Initialization with Chart.js
function initCharts() {
    // Threat Trends Chart
    const trendsCtx = document.getElementById('threatTrendsChart').getContext('2d');
    new Chart(trendsCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Threats Detected',
                data: [65, 78, 90, 81, 86, 95, 103],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Blocked Attacks',
                data: [45, 52, 60, 55, 62, 70, 78],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(100, 116, 139, 0.2)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                }
            }
        }
    });

    // Threat Distribution Chart
    const distributionCtx = document.getElementById('threatDistributionChart').getContext('2d');
    new Chart(distributionCtx, {
        type: 'doughnut',
        data: {
            labels: ['Phishing', 'Malware', 'Ransomware', 'APT', 'Botnet'],
            datasets: [{
                data: [35, 25, 20, 12, 8],
                backgroundColor: [
                    '#3b82f6',
                    '#10b981',
                    '#ef4444',
                    '#8b5cf6',
                    '#f59e0b'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            }
        }
    });

    // Attack Vectors Chart
    const vectorsCtx = document.getElementById('attackVectorsChart').getContext('2d');
    new Chart(vectorsCtx, {
        type: 'bar',
        data: {
            labels: ['Email', 'Web', 'USB', 'Network', 'Cloud', 'Social Media'],
            datasets: [{
                label: 'Attack Count',
                data: [450, 320, 180, 290, 150, 220],
                backgroundColor: '#3b82f6',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(100, 116, 139, 0.2)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                }
            }
        }
    });
}

// Live Feed
function initLiveFeed() {
    const feedList = document.getElementById('liveFeed');
    const feedData = [
        { type: 'critical', icon: 'fa-triangle-exclamation', title: 'DDoS Attack Detected', desc: 'Large-scale DDoS targeting government portals', time: 'Just now' },
        { type: 'high', icon: 'fa-shield-alt', title: 'Malicious IP Blocked', desc: 'IP 185.220.101.45 blocked at firewall', time: '2 min ago' },
        { type: 'medium', icon: 'fa-envelope', title: 'Phishing Campaign', desc: 'New phishing emails targeting banking sector', time: '5 min ago' },
        { type: 'high', icon: 'fa-virus', title: 'Malware Sample Identified', desc: 'New Emotet variant detected in email attachment', time: '8 min ago' },
        { type: 'critical', icon: 'fa-user-secret', title: 'APT Activity Detected', desc: 'Suspicious activity linked to APT29', time: '12 min ago' },
        { type: 'medium', icon: 'fa-link', title: 'Malicious Domain Blocked', desc: 'Domain lockbit-download[.]xyz blocked', time: '15 min ago' }
    ];

    feedData.forEach(feed => {
        const feedItem = document.createElement('div');
        feedItem.className = `feed-item ${feed.type}`;
        feedItem.innerHTML = `
            <div class="feed-icon">
                <i class="fas ${feed.icon}"></i>
            </div>
            <div class="feed-content">
                <h4>${feed.title}</h4>
                <p>${feed.desc}</p>
                <span class="feed-time">${feed.time}</span>
            </div>
        `;
        feedList.appendChild(feedItem);
    });

    // Refresh button functionality
    document.getElementById('refreshFeed').addEventListener('click', function() {
        this.querySelector('i').classList.add('fa-spin');
        setTimeout(() => {
            this.querySelector('i').classList.remove('fa-spin');
            // Simulate new feed items
            addNewFeedItem();
        }, 1000);
    });
}

function addNewFeedItem() {
    const feedList = document.getElementById('liveFeed');
    const newFeeds = [
        { type: 'high', icon: 'fa-bug', title: 'Vulnerability Exploit Attempt', desc: 'CVE-2024-1234 exploit attempt blocked', time: 'Just now' },
        { type: 'critical', icon: 'fa-lock', title: 'Ransomware Activity', desc: 'LockBit encryption attempt detected', time: 'Just now' },
        { type: 'medium', icon: 'fa-globe', title: 'Suspicious DNS Query', desc: 'Multiple queries to known C2 domain', time: 'Just now' }
    ];

    const randomFeed = newFeeds[Math.floor(Math.random() * newFeeds.length)];
    const feedItem = document.createElement('div');
    feedItem.className = `feed-item ${randomFeed.type}`;
    feedItem.innerHTML = `
        <div class="feed-icon">
            <i class="fas ${randomFeed.icon}"></i>
        </div>
        <div class="feed-content">
            <h4>${randomFeed.title}</h4>
            <p>${randomFeed.desc}</p>
            <span class="feed-time">${randomFeed.time}</span>
        </div>
    `;
    feedList.insertBefore(feedItem, feedList.firstChild);

    // Keep only 10 items
    while (feedList.children.length > 10) {
        feedList.removeChild(feedList.lastChild);
    }
}

// Recent Updates Table
function initRecentUpdates() {
    const tableBody = document.getElementById('recentUpdatesTable');
    const updates = [
        { time: '2024-01-20 14:32', type: 'Malicious IP', ioc: '185.220.101.45', severity: 'high', source: 'AbuseIPDB' },
        { time: '2024-01-20 14:28', type: 'Phishing Domain', ioc: 'secure-banking[.]com', severity: 'critical', source: 'PhishTank' },
        { time: '2024-01-20 14:15', type: 'Malware Hash', ioc: 'a1b2c3d4e5f6...', severity: 'high', source: 'VirusTotal' },
        { time: '2024-01-20 14:02', type: 'C2 Server', ioc: '91.219.236.222', severity: 'critical', source: 'Internal Honeypot' },
        { time: '2024-01-20 13:45', type: 'Suspicious URL', ioc: 'hxxps://fake-gov[.]com/login', severity: 'medium', source: 'URLScan.io' }
    ];

    updates.forEach(update => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${update.time}</td>
            <td>${update.type}</td>
            <td><code>${update.ioc}</code></td>
            <td><span class="severity-badge ${update.severity}">${update.severity.charAt(0).toUpperCase() + update.severity.slice(1)}</span></td>
            <td>${update.source}</td>
            <td>
                <button class="threat-action-btn" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Simulate Real-time Updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Update stats randomly
        const totalThreats = document.getElementById('totalThreats');
        const currentCount = parseInt(totalThreats.textContent.replace(',', ''));
        totalThreats.textContent = (currentCount + Math.floor(Math.random() * 5)).toLocaleString();
    }, 10000);
}

// IOC Analysis
function initIOCAnalysis() {
    const iocTabs = document.querySelectorAll('.ioc-tab');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const iocInput = document.getElementById('iocInput');
    const analysisResults = document.getElementById('analysisResults');

    // Tab switching
    iocTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            iocTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update placeholder based on tab
            const type = this.getAttribute('data-type');
            const placeholders = {
                ip: 'Enter IP address (e.g., 8.8.8.8)',
                domain: 'Enter domain name (e.g., example.com)',
                url: 'Enter full URL (e.g., https://example.com/page)',
                hash: 'Enter MD5, SHA1, or SHA256 hash',
                dns: 'Enter domain for DNS lookup',
                whois: 'Enter domain or IP for WHOIS lookup',
                ssl: 'Enter domain for SSL certificate analysis',
                asn: 'Enter ASN number (e.g., AS15169)',
                email: 'Paste email headers here'
            };
            iocInput.placeholder = placeholders[type] || 'Enter IOC...';
        });
    });

    // Analyze button
    analyzeBtn.addEventListener('click', function() {
        const input = iocInput.value.trim();
        if (!input) {
            alert('Please enter an IOC to analyze');
            return;
        }

        // Show loading state
        analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
        
        // Simulate API call
        setTimeout(() => {
            analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analyze';
            analysisResults.style.display = 'block';
            
            // Update results based on input type
            updateAnalysisResults(input);
            
            // Scroll to results
            analysisResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1500);
    });

    // Enter key support
    iocInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            analyzeBtn.click();
        }
    });
}

function updateAnalysisResults(input) {
    const resultTitle = document.getElementById('resultTitle');
    const resultType = document.getElementById('resultType');
    const scoreValue = document.getElementById('scoreValue');
    
    // Detect IOC type and update UI
    const ipRegex = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
    const hashRegex = /^[a-fA-F0-9]{32,64}$/;
    
    if (ipRegex.test(input)) {
        resultTitle.textContent = input;
        resultType.textContent = 'IP Address';
        scoreValue.textContent = Math.floor(Math.random() * 100);
    } else if (domainRegex.test(input)) {
        resultTitle.textContent = input;
        resultType.textContent = 'Domain';
        scoreValue.textContent = Math.floor(Math.random() * 100);
    } else if (hashRegex.test(input)) {
        resultTitle.textContent = input.substring(0, 16) + '...';
        resultType.textContent = 'File Hash';
        scoreValue.textContent = Math.floor(Math.random() * 100);
    } else {
        resultTitle.textContent = input;
        resultType.textContent = 'Unknown IOC';
        scoreValue.textContent = Math.floor(Math.random() * 100);
    }
}

// API Integrations
function initAPIIntegrations() {
    const apiModal = document.getElementById('apiModal');
    const addApiBtn = document.getElementById('addApiBtn');
    const modalClose = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('cancelBtn');
    const saveApiBtn = document.getElementById('saveApiBtn');
    const configureBtns = document.querySelectorAll('.api-btn.configure');

    // Open modal
    addApiBtn.addEventListener('click', () => {
        apiModal.classList.add('active');
    });

    // Close modal
    const closeModal = () => {
        apiModal.classList.remove('active');
    };

    modalClose.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    saveApiBtn.addEventListener('click', () => {
        // Simulate saving API configuration
        alert('API configuration saved successfully!');
        closeModal();
    });

    // Configure buttons
    configureBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const service = this.closest('.api-card').getAttribute('data-service');
            document.getElementById('apiService').value = service;
            apiModal.classList.add('active');
        });
    });

    // Test connection buttons
    const testBtns = document.querySelectorAll('.api-btn.test');
    testBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.disabled) return;
            
            const originalText = this.textContent;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing...';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                alert('Connection successful! API is working properly.');
            }, 1500);
        });
    });

    // Delete buttons
    const deleteBtns = document.querySelectorAll('.api-btn.delete');
    deleteBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.disabled) return;
            
            if (confirm('Are you sure you want to remove this API integration?')) {
                this.closest('.api-card').remove();
            }
        });
    });

    // Close modal on outside click
    apiModal.addEventListener('click', (e) => {
        if (e.target === apiModal) {
            closeModal();
        }
    });
}

// Notifications
function initNotifications() {
    const notificationBtn = document.querySelector('.notification-btn');
    const notificationPanel = document.getElementById('notificationPanel');
    const clearNotifications = document.getElementById('clearNotifications');

    notificationBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notificationPanel.classList.toggle('active');
    });

    clearNotifications.addEventListener('click', () => {
        const notificationList = document.getElementById('notificationList');
        notificationList.innerHTML = '<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No notifications</div>';
    });

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
        if (!notificationPanel.contains(e.target) && !notificationBtn.contains(e.target)) {
            notificationPanel.classList.remove('active');
        }
    });
}

// Global Search
function initSearch() {
    const searchInput = document.getElementById('globalSearch');
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                // Simulate search
                alert(`Searching for: ${query}\n\nIn a real implementation, this would search across all intelligence data.`);
            }
        }
    });
}

// Export Functionality
document.querySelector('.export-btn').addEventListener('click', function() {
    const exportOptions = [
        { format: 'PDF', action: 'exportPDF' },
        { format: 'CSV', action: 'exportCSV' },
        { format: 'JSON', action: 'exportJSON' }
    ];
    
    const selectedFormat = prompt('Select export format:\n1. PDF\n2. CSV\n3. JSON\n\nEnter number (1-3):');
    
    if (selectedFormat) {
        alert(`Exporting data as ${exportOptions[selectedFormat - 1]?.format || 'Unknown'}...\n\nIn a real implementation, this would download the file.`);
    }
});

// Utility Functions
function formatDate(date) {
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function generateRandomIP() {
    return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
}

// Console branding
console.log('%c CTI Azerbaijan ', 'background: #3b82f6; color: white; font-size: 20px; padding: 10px;');
console.log('%c Cyber Threat Intelligence Platform ', 'color: #3b82f6; font-size: 14px;');
console.log('%c Ready to protect Azerbaijan from cyber threats! 🛡️ ', 'color: #10b981; font-size: 12px;');
