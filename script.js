// PlaySafe Slots - Main Script

document.addEventListener('DOMContentLoaded', () => {

    // --- 0.1 Master Header Injection ---
    const headerElement = document.querySelector('header.main-header');
    if (headerElement) {
        headerElement.innerHTML = `
            <div class="container nav-container">
                <a href="index.html" class="logo">
                    <img src="playsafe_logo.png" alt="PlaySafe Logo" onerror="this.style.display='none'">
                    PlaySafe<span>Slots PT</span>
                </a>

                <nav>
                    <ul class="nav-menu">
                        <li class="nav-item"><a href="index.html" class="nav-link">Home</a></li>
                        <li class="nav-item"><a href="games.html" class="nav-link">Games</a></li>
                        <li class="nav-item"><a href="providers.html" class="nav-link">Top Providers</a></li>
                        
                        <!-- Community Dropdown -->
                        <li class="nav-item dropdown">
                            <span class="nav-link">Community ▾</span>
                            <div class="dropdown-menu">
                                <a href="community.html" class="dropdown-item">Discussions Hub</a>
                                <a href="news.html" class="dropdown-item">Latest News</a>
                                <a href="tournaments.html" class="dropdown-item">Tournaments</a>
                                <a href="vip.html" class="dropdown-item" style="color:#ffd700"><i class="fas fa-crown"></i> VIP Elite Club</a>
                            </div>
                        </li>

                        <!-- Help Dropdown -->
                        <li class="nav-item dropdown">
                            <span class="nav-link">Resources ▾</span>
                            <div class="dropdown-menu">
                                <a href="guides.html" class="dropdown-item">Guides & Strategies</a>
                                <a href="bonuses.html" class="dropdown-item">Bonuses & Offers</a>
                                <a href="comparison.html" class="dropdown-item">Compare Providers</a>
                                <a href="faq.html" class="dropdown-item">FAQ</a>
                            </div>
                        </li>
                    </ul>
                </nav>

                <div class="header-actions">
                    <button class="btn search-btn"><i class="fas fa-search"></i></button>
                    <a href="contact.html" class="btn btn-signup">Sign Up</a>
                    <button class="mobile-toggle"><i class="fas fa-bars"></i></button>
                </div>
            </div>
        `;

        // Active Link Logic
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link, .dropdown-item');
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
                // Also highlight parent if it's a dropdown item
                const parentDropdown = link.closest('.nav-item');
                if (parentDropdown) parentDropdown.querySelector('.nav-link').classList.add('active');
            }
        });

        // Initialize mobile menu after header injection
        setTimeout(() => {
            initMobileMenu();
        }, 200);
    }

    // Also try to initialize if header already exists
    if (document.querySelector('header.main-header')) {
        setTimeout(() => {
            initMobileMenu();
        }, 100);
    }

    function initMobileMenu() {
        // Mobile Menu Toggle
        const mobileBtn = document.querySelector('.mobile-toggle');
        const navMenu = document.querySelector('.nav-menu');
        const header = document.querySelector('.main-header');
        const body = document.body;

        if (!mobileBtn || !navMenu) {
            // Retry after a short delay if elements not found
            setTimeout(() => {
                const retryBtn = document.querySelector('.mobile-toggle');
                const retryMenu = document.querySelector('.nav-menu');
                if (retryBtn && retryMenu) {
                    initMobileMenu();
                }
            }, 300);
            return;
        }

        // Remove existing listeners to prevent duplicates
        const newMobileBtn = mobileBtn.cloneNode(true);
        mobileBtn.parentNode.replaceChild(newMobileBtn, mobileBtn);

        const newNavMenu = navMenu;

        newMobileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            newNavMenu.classList.toggle('active');
            newMobileBtn.classList.toggle('active');
            
            // Change icon
            const icon = newMobileBtn.querySelector('i');
            if (icon) {
                if (newNavMenu.classList.contains('active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
            
            // Prevent body scroll when menu is open
            if (newNavMenu.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (newNavMenu.classList.contains('active') && 
                !newNavMenu.contains(e.target) && 
                !newMobileBtn.contains(e.target)) {
                newNavMenu.classList.remove('active');
                newMobileBtn.classList.remove('active');
                body.style.overflow = '';
                
                const icon = newMobileBtn.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            }
        });

        // Close menu when clicking on a link
        const navLinks = newNavMenu.querySelectorAll('.nav-link, .dropdown-item');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                newNavMenu.classList.remove('active');
                newMobileBtn.classList.remove('active');
                body.style.overflow = '';
                
                const icon = newMobileBtn.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            });
        });

        // Handle window resize
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                if (window.innerWidth > 768) {
                    newNavMenu.classList.remove('active');
                    newMobileBtn.classList.remove('active');
                    body.style.overflow = '';
                    
                    const icon = newMobileBtn.querySelector('i');
                    if (icon) {
                        icon.className = 'fas fa-bars';
                    }
                }
            }, 250);
        });
    }

    // --- 0.2 Mega Footer Injection ---
    const footerElement = document.querySelector('footer.main-footer');
    if (footerElement) {
        footerElement.innerHTML = `
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <div class="logo">
                        <img src="playsafe_logo.png" alt="PlaySafe Logo" onerror="this.style.display='none'">
                        PlaySafe<span>Slots PT</span>
                    </div>
                    <p style="margin-top:1rem; color:var(--text-muted); line-height:1.6;">Your trusted source for demo slot platform reviews and rankings. Play safely, play responsibly.</p>
                </div>
                <div class="footer-col">
                    <h4>Top Providers</h4>
                    <ul class="footer-links">
                        <li><a href="providers.html">LuckySpins</a></li>
                        <li><a href="providers.html">FortunaPlay</a></li>
                        <li><a href="providers.html">MegaSlots</a></li>
                        <li><a href="providers.html">DiamondReels</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Resources</h4>
                    <ul class="footer-links">
                        <li><a href="guides.html">How to Play</a></li>
                        <li><a href="guides.html">Strategies</a></li>
                        <li><a href="guides.html">Game Rules</a></li>
                        <li><a href="bonuses.html">Bonuses</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Company</h4>
                    <ul class="footer-links">
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                        <li><a href="responsible-gaming.html">Responsible Gaming</a></li>
                        <li><a href="privacy.html">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom">
                <div>© 2025 PlaySafe Slots Portugal. All rights reserved.</div>
                <div>
                    Disclaimer: This website provides information about demo gaming platforms only. No real money gambling is offered. 18+ Only.
                </div>
                <div style="display: flex; gap: 1rem;">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                </div>
            </div>
        </div>
        `;
    }

    // --- 1. Global Components Injection ---
    // Inject HTML for Widgets (Chat, Cookie, Modal) so it appears on all pages
    const body = document.body;

    // Chat Widget HTML
    const chatHTML = `
        <div class="chat-widget">
            <div class="chat-window" id="chatWindow">
                <div class="chat-header">
                    <span><i class="fas fa-headset"></i> Support Agent</span>
                    <i class="fas fa-times" id="closeChatBtn" style="cursor:pointer"></i>
                </div>
                <div class="chat-body" id="chatBody">
                    <!-- Messages -->
                </div>
                <div style="padding: 10px; border-top: 1px solid rgba(255,255,255,0.1);">
                    <div style="display:flex; gap:5px;">
                        <input type="text" id="chatInput" placeholder="Type a message..." style="flex:1; padding: 8px; border-radius: 4px; border: none; background: rgba(255,255,255,0.1); color: white;">
                        <button id="sendChat" style="background:var(--primary); border:none; color:white; padding:0 10px; border-radius:4px;"><i class="fas fa-paper-plane"></i></button>
                    </div>
                </div>
            </div>
            <button class="chat-button" id="chatBtn">
                <i class="fas fa-comments"></i>
            </button>
        </div>
    `;

    // Cookie Banner HTML
    const cookieHTML = `
        <div class="cookie-banner" id="cookieBanner">
            <div style="color: #cbd5e1; font-size: 0.95rem;">
                <i class="fas fa-cookie-bite" style="color: var(--secondary); margin-right: 10px;"></i>
                We use cookies to ensure you get the best experience on our website. 
                <a href="privacy.html" style="color: var(--primary); text-decoration: underline; margin-left:5px;">Learn More</a>
            </div>
            <button class="btn btn-primary btn-sm" id="acceptCookies" style="white-space:nowrap;">Accept All</button>
        </div>
    `;

    // Exit Modal HTML
    const modalHTML = `
        <div class="modal-overlay" id="exitModal">
            <div class="modal-content">
                <button class="modal-close" id="closeModalCross"><i class="fas fa-times"></i></button>
                <i class="fas fa-gift fa-4x" style="color: var(--secondary); margin-bottom: 1rem;"></i>
                <h2 style="color:white; margin-bottom:0.5rem;">Wait! Don't Leave Yet</h2>
                <p style="color: #94a3b8; margin-bottom: 1.5rem;">
                    Sign up now for our newsletter and get the <strong>Top 10 Secret Slots</strong> list!
                </p>
                <input type="email" placeholder="Enter your email" style="width: 100%; padding: 1rem; margin-bottom: 1rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); background: #0f172a; color:white;">
                <button class="btn btn-primary btn-block" id="modalSubmit">Get The List</button>
            </div>
        </div>
    `;

    // Append to body (if not already there - simple check)
    if (!document.querySelector('.chat-widget')) body.insertAdjacentHTML('beforeend', chatHTML);
    if (!document.querySelector('.cookie-banner')) body.insertAdjacentHTML('beforeend', cookieHTML);
    if (!document.querySelector('.modal-overlay')) body.insertAdjacentHTML('beforeend', modalHTML);


    // --- 2. Logic for Components ---

    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(15, 23, 42, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
        } else {
            header.style.background = 'rgba(15, 23, 42, 0.95)';
            header.style.boxShadow = 'none';
        }
    });

    // Tab Switching
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.style.display = 'none');
                tab.classList.add('active');
                const target = document.getElementById(tab.dataset.target);
                if (target) target.style.display = 'block';
            });
        });
    }

    // Live Chat Logic
    const chatBtn = document.getElementById('chatBtn');
    const chatWindow = document.getElementById('chatWindow');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const chatInput = document.getElementById('chatInput');
    const sendChat = document.getElementById('sendChat');
    const chatBody = document.getElementById('chatBody');

    if (chatBtn && chatWindow) {
        chatBtn.addEventListener('click', () => {
            if (chatWindow.style.display === 'flex') {
                chatWindow.style.display = 'none';
            } else {
                chatWindow.style.display = 'flex';
                // Fake bot message only once
                if (chatBody.children.length === 0) {
                    setTimeout(() => {
                        addMessage('bot', 'Hello! 👋 How can I help you find the best free slots today?');
                    }, 500);
                }
            }
        });

        closeChatBtn.addEventListener('click', () => {
            chatWindow.style.display = 'none';
        });

        const sendMessage = () => {
            const text = chatInput.value.trim();
            if (text) {
                addMessage('user', text);
                chatInput.value = '';
                // Fake Response
                setTimeout(() => {
                    addMessage('bot', 'Thanks for your message! Our agents are currently busy, but we recommend checking out "LuckySpins" for the best demo experience.');
                }, 1500);
            }
        };

        sendChat.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    function addMessage(type, text) {
        const msg = document.createElement('div');
        msg.className = `chat-msg ${type}`;
        msg.innerText = text;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    // Cookie Banner Logic
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptCookies = document.getElementById('acceptCookies');

    setTimeout(() => {
        if (!localStorage.getItem('cookiesAccepted') && cookieBanner) {
            cookieBanner.classList.add('show');
        }
    }, 1500);

    if (acceptCookies) {
        acceptCookies.addEventListener('click', () => {
            cookieBanner.classList.remove('show');
            localStorage.setItem('cookiesAccepted', 'true');
        });
    }

    // Exit Intent Logic
    const exitModal = document.getElementById('exitModal');
    const closeModalCross = document.getElementById('closeModalCross');
    const modalSubmit = document.getElementById('modalSubmit');
    let modalShown = false;

    if (exitModal) {
        document.addEventListener('mouseleave', (e) => {
            if (e.clientY < 0 && !modalShown && !localStorage.getItem('subscribed')) {
                exitModal.style.display = 'flex';
                modalShown = true;
            }
        });

        const closeModal = () => {
            exitModal.style.display = 'none';
        };

        if (closeModalCross) closeModalCross.addEventListener('click', closeModal);
        if (modalSubmit) modalSubmit.addEventListener('click', () => {
            alert('Thanks for subscribing!');
            localStorage.setItem('subscribed', 'true');
            closeModal();
        });

        exitModal.addEventListener('click', (e) => {
            if (e.target === exitModal) closeModal();
        });
    }
});
