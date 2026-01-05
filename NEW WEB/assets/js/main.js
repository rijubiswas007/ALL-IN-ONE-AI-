import { aiCategories, aiTools } from './data.js';

// Centralized Translations
const translations = {
    en: {
        nav_home: "Home",
        nav_categories: "Categories",
        nav_about: "About",
        hero_badge: "CURATED AI DIRECTORY 2026",
        hero_title_1: "Explore the Future",
        hero_title_2: "of Intelligence.",
        hero_desc: "Discover, compare, and launch the world's most powerful AI tools from one production-grade dashboard. Verified official links and logos.",
        search_placeholder: "Search premium AI tools...",
        ai_filter_btn: "AI Filter",
        filter_panel_title: "Select Filter",
        filter_free: "✓ Free AI",
        filter_paid: "✓ Paid AI",
        filter_reset: "Reset Filters",
        filter_all: "All Tools",
        empty_title: "No tools found",
        empty_desc: "We couldn't find any tools matching your criteria. Try adjusting your search or filters.",
        about_title: "Professional AI Curation",
        about_desc: "AI HUB CENTRAL is the industry-standard directory for the world's most impactful artificial intelligence platforms. We provide direct access to official tools, ensuring you stay productive with verified, high-performance resources. No fluff, no broken links—just pure intelligence at your fingertips.",
        footer_desc: "The premium launchpad for professional AI tools. Verified links, official branding, and optimized workflows for the modern creator.",
        footer_directory: "Directory",
        footer_support: "Support",
        btn_launch: "Launch Site",
        btn_explore: "Explore",
        btn_info: "Info",
        // Categories
        text: "Text / Chat AI",
        research: "Search / Research AI",
        image: "Image / Design AI",
        video: "Video AI",
        audio: "Audio / Voice / Music AI",
        coding: "Coding / Developer AI",
        writing: "Writing / Content AI",
        productivity: "Productivity / Automation AI"
    },
    bn: {
        nav_home: "হোম",
        nav_categories: "ক্যাটাগরি",
        nav_about: "সম্পর্কে",
        hero_badge: "কিউরেটেড AI ডিরেক্টরি ২০২৬",
        hero_title_1: "এক্সপ্লোর করুন",
        hero_title_2: "বুদ্ধিমত্তার ভবিষ্যৎ।",
        hero_desc: "বিশ্বের সবচেয়ে শক্তিশালী AI টুলগুলো এক ড্যাশবোর্ড থেকে আবিষ্কার এবং ব্যবহার করুন। ভেরিফাইড অফিসিয়াল লিঙ্ক এবং লোগো।",
        search_placeholder: "প্রিমিয়াম AI টুল খুঁজুন...",
        ai_filter_btn: "AI ফিল্টার",
        filter_panel_title: "ফিল্টার নির্বাচন করুন",
        filter_free: "✓ ফ্রি AI",
        filter_paid: "✓ পেইড AI",
        filter_reset: "ফিল্টার রিসেট",
        filter_all: "সব টুলস",
        empty_title: "কোনো টুল পাওয়া যায়নি",
        empty_desc: "আপনার ক্রাইটেরিয়া অনুযায়ী কোনো টুল পাওয়া যায়নি। দয়া করে সার্চ বা ফিল্টার পরিবর্তন করুন।",
        about_title: "প্রফেশনাল AI কিউরেশন",
        about_desc: "AI HUB CENTRAL হলো বিশ্বের সবচেয়ে প্রভাবশালী কৃত্রিম বুদ্ধিমত্তা প্ল্যাটফর্মগুলোর জন্য ইন্ডাস্ট্রি-স্ট্যান্ডার্ড ডিরেক্টরি। আমরা অফিসিয়াল টুলগুলোতে সরাসরি অ্যাক্সেস প্রদান করি, যা নিশ্চিত করে যে আপনি ভেরিফাইড এবং উচ্চ-ক্ষমতাসম্পন্ন রিসোর্স ব্যবহার করছেন। কোনো অপ্রয়োজনীয় তথ্য বা ভাঙা লিঙ্ক নেই—শুধুমাত্র বিশুদ্ধ বুদ্ধিমত্তা আপনার হাতের মুঠোয়।",
        footer_desc: "প্রফেশনাল AI টুলগুলোর জন্য প্রিমিয়াম লঞ্চপ্যাড। ভেরিফাইড লিঙ্ক, অফিসিয়াল ব্র্যান্ডিং এবং আধুনিক ক্রিয়েটরদের জন্য অপ্টিমাইজড ওয়ার্কফ্লো।",
        footer_directory: "ডিরেক্টরি",
        footer_support: "সাপোর্ট",
        btn_launch: "সাইট দেখুন",
        btn_explore: "এক্সপ্লোর",
        btn_info: "তথ্য",
        // Categories
        text: "টেক্সট / চ্যাট AI",
        research: "সার্চ / রিসার্চ AI",
        image: "ইমেজ / ডিজাইন AI",
        video: "ভিডিও AI",
        audio: "অডিও / মিউজিক AI",
        coding: "কোডিং / ডেভেলপার AI",
        writing: "রাইটিং / কনটেন্ট AI",
        productivity: "প্রোডাক্টিভিটি / অটোমেশন AI"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const aiGrid = document.getElementById('ai-grid');
    const filtersContainer = document.getElementById('filters-container');
    const categoryDropdown = document.getElementById('category-dropdown');
    const themeToggle = document.getElementById('theme-toggle');
    const langToggle = document.getElementById('lang-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const searchInput = document.getElementById('search-input');
    const emptyState = document.getElementById('empty-state');

    // New Elements
    const aiFilterBtn = document.getElementById('ai-filter-btn');
    const aiFilterPanel = document.getElementById('ai-filter-panel');
    const priceFilterBtns = document.querySelectorAll('.price-filter-btn');

    let currentCategory = 'all';
    let currentPriceFilter = 'all';
    let currentLang = localStorage.getItem('lang') || 'en';

    // Theme Management
    const initTheme = () => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        } else {
            document.documentElement.classList.remove('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    };

    themeToggle.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        }
    });

    // Language Management
    const updateLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        
        // Update Toggle UI
        const enSpan = langToggle.children[0];
        const bnSpan = langToggle.children[2];
        if (lang === 'en') {
            enSpan.className = "uppercase tracking-wider font-bold text-slate-900 dark:text-white";
            bnSpan.className = "opacity-50 hover:opacity-100 transition-opacity cursor-pointer";
        } else {
            enSpan.className = "uppercase tracking-wider opacity-50 hover:opacity-100 transition-opacity cursor-pointer";
            bnSpan.className = "font-bold text-slate-900 dark:text-white";
        }

        // Update Static Text
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Update Placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Re-render Dynamic Content
        renderCategories();
        renderTools(aiTools); // This will re-filter but we need to pass current filtered list ideally, but aiTools is source of truth.
        filterTools(currentCategory); // Re-apply filters to update view
        
        // Update Filter Button Text (Dynamic State)
        updateFilterBtnText();
    };

    langToggle.addEventListener('click', () => {
        const newLang = currentLang === 'en' ? 'bn' : 'en';
        updateLanguage(newLang);
    });

    const t = (key) => {
        return translations[currentLang][key] || key;
    };

    // Toggle Filter Panel
    if (aiFilterBtn) {
        aiFilterBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            aiFilterPanel.classList.toggle('hidden');
        });
    }

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
        if (aiFilterBtn && aiFilterPanel && !aiFilterBtn.contains(e.target) && !aiFilterPanel.contains(e.target)) {
            aiFilterPanel.classList.add('hidden');
        }
    });

    // Handle Price Filtering
    priceFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentPriceFilter = btn.dataset.price;
            filterTools(currentCategory);
            aiFilterPanel.classList.add('hidden');
            
            updateFilterBtnText();
        });
    });

    const updateFilterBtnText = () => {
        if (currentPriceFilter !== 'all') {
            const label = currentPriceFilter === 'Free' ? (currentLang === 'bn' ? 'ফ্রি' : 'Free') : (currentLang === 'bn' ? 'পেইড' : 'Paid');
            aiFilterBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> ${label} AI`;
        } else {
            aiFilterBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg> ${t('ai_filter_btn')}`;
        }
    };

    // Render Categories
    const renderCategories = () => {
        // Clear existing to avoid duplication if re-rendered
        filtersContainer.innerHTML = '';
        const allBtn = document.createElement('button');
        allBtn.className = `filter-btn ${currentCategory === 'all' ? 'active' : ''}`;
        allBtn.dataset.category = 'all';
        allBtn.textContent = t('filter_all');
        filtersContainer.appendChild(allBtn);

        categoryDropdown.innerHTML = '';

        aiCategories.forEach(cat => {
            // Pills
            const btn = document.createElement('button');
            btn.className = `filter-btn ${currentCategory === cat.id ? 'active' : ''}`;
            btn.dataset.category = cat.id;
            const catName = t(cat.id) || cat.name;
            btn.innerHTML = `
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${cat.icon}" />
                </svg>
                ${catName}
            `;
            filtersContainer.appendChild(btn);

            // Dropdown Item
            const dropItem = document.createElement('button');
            dropItem.className = 'w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 text-slate-700 dark:text-slate-300';
            dropItem.innerHTML = `
                <svg class="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${cat.icon}" />
                </svg>
                ${catName}
            `;
            dropItem.onclick = () => {
                filterTools(cat.id);
                window.scrollTo({ top: filtersContainer.offsetTop - 100, behavior: 'smooth' });
            };
            categoryDropdown.appendChild(dropItem);
        });
    };

    // Render AI Cards
    const renderTools = (tools) => {
        aiGrid.innerHTML = '';
        if (tools.length === 0) {
            emptyState.classList.remove('hidden');
        } else {
            emptyState.classList.add('hidden');
            tools.forEach((tool) => {
                const card = document.createElement('div');
                card.className = 'ai-grid-item show group bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-100 dark:border-slate-800 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden flex flex-col';
                
                // Optimized logo container with high-res official logo
                const logoHtml = `<div class="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 p-2 flex items-center justify-center shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden group-hover:scale-110 transition-transform duration-300">
                                    <img src="${tool.logo}" alt="${tool.name} logo" class="max-w-full max-h-full object-contain" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(tool.name)}&background=0ea5e9&color=fff'">
                                  </div>`;

                // Pricing Badge Logic
                const pricingBadge = `<span class="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${tool.pricing === 'Free' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'}">${tool.pricing
                card.innerHTML = `
                    ${pricingBadge}
                    <div class="flex justify-between items-start mb-4">
                        ${logoHtml}
                        <span class="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500">
                            ${tool.category}
                        </span>
                    </div>
                    <h3 class="text-xl font-bold mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">${tool.name}</h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm mb-6 flex-grow">
                        ${tool.description}
                    </p>
                    <div class="flex items-center justify-between mt-auto">
                        ${tool.isInfo ? `<span class="text-xs font-semibold text-amber-500 flex items-center gap-1.5"><svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> ${t('btn_info')}</span>` : ''}
                        <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary px-5 py-2.5 text-sm ml-auto group/btn">
                            ${tool.isInfo ? t('btn_explore') : t('btn_launch')}
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                `;
                aiGrid.appendChild(card);
            });
        }
    };

    const filterTools = (category) => {
        currentCategory = category;
        
        // Update Buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.dataset.category === category) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        const query = searchInput.value.toLowerCase();
        const filtered = aiTools.filter(tool => {
            const matchesCategory = category === 'all' || tool.category === category;
            const matchesSearch = tool.name.toLowerCase().includes(query) || tool.description.toLowerCase().includes(query);
            const matchesPrice = currentPriceFilter === 'all' || tool.pricing === currentPriceFilter;
            return matchesCategory && matchesSearch && matchesPrice;
        });

        renderTools(filtered);
    };

    // Event Listeners
    filtersContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (btn) {
            filterTools(btn.dataset.category);
        }
    });

    searchInput.addEventListener('input', () => {
        filterTools(currentCategory);
    });

    // Init
    initTheme();
    updateLanguage(currentLang); // This initializes everything
});
