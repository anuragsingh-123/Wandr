document.addEventListener('DOMContentLoaded', () => {

    // --- Toast Notification System ---
    function showToast(message) {
        const existingToast = document.getElementById('wandr-toast');
        if (existingToast) existingToast.remove();

        const toast = document.createElement('div');
        toast.id = 'wandr-toast';
        toast.innerText = message;
        
        toast.style.position = 'fixed';
        toast.style.bottom = '2rem';
        toast.style.left = '50%';
        toast.style.transform = 'translate(-50%, 20px)';
        toast.style.backgroundColor = '#111111';
        toast.style.color = '#ffffff';
        toast.style.padding = '1rem 2rem';
        toast.style.fontFamily = '"Space Grotesk", sans-serif';
        toast.style.fontSize = '0.75rem';
        toast.style.letterSpacing = '0.2em';
        toast.style.textTransform = 'uppercase';
        toast.style.zIndex = '9999';
        toast.style.opacity = '0';
        toast.style.transition = 'all 0.3s ease';
        toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';

        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translate(-50%, 0)';
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translate(-50%, 20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    window.showToast = showToast;

    // --- Detail View Modal System ---
    const createModalStructure = () => {
        if (document.getElementById('wandr-global-modal')) return;
        
        const modalHtml = `
            <div id="wandr-global-modal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md opacity-0 pointer-events-none transition-all duration-500">
                <div id="wandr-modal-inner" class="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto overflow-x-hidden bg-surface border border-outline-variant shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] flex flex-col md:flex-row m-4 transform scale-[0.97] translate-y-4 transition-all duration-500 delay-100">
                    <button id="modal-close-btn" class="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-wandr-red text-white font-mono text-xs transition-colors backdrop-blur-sm">[ X ]</button>
                    
                    <div class="w-full md:w-1/2 h-64 md:h-auto min-h-[400px] relative">
                        <img id="modal-img" src="" class="w-full h-full object-cover grayscale opacity-90 transition-all duration-1000 hover:grayscale-0" />
                        <div id="modal-tag" class="absolute top-4 left-4 bg-wandr-red text-white font-mono text-[10px] px-3 py-1 tracking-widest uppercase shadow-[0_5px_15px_rgba(255,0,0,0.3)]"></div>
                    </div>
                    
                    <div class="w-full md:w-1/2 p-8 md:p-14 flex flex-col justify-between border-l border-outline-variant/30 relative overflow-hidden">
                        <!-- Abstract Background element -->
                        <div class="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
                            <span class="material-symbols-outlined text-[20rem]" data-icon="travel_explore">travel_explore</span>
                        </div>
                        
                        <div class="relative z-10">
                            <span id="modal-location" class="font-mono text-[10px] text-primary uppercase tracking-widest block mb-4">[ LOCATION ]</span>
                            <h2 id="modal-title" class="font-headline text-4xl md:text-5xl uppercase font-bold tracking-tighter mb-8 leading-none max-w-[90%]">TITLE</h2>
                            
                            <p class="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-4">EXECUTIVE SUMMARY:</p>
                            <p class="font-title text-sm tracking-tight text-white mb-10 border-l-2 border-primary/50 pl-4 py-1 leading-relaxed">
                                Exclusive rate secured for this property. Access the brutalist serenity of our curated network before this protocol expires.
                            </p>

                            <div class="grid grid-cols-2 gap-4 mb-8">
                                <div class="border border-outline-variant p-4 text-center bg-surface-container-low/50 hover:border-primary transition-colors">
                                    <span class="material-symbols-outlined text-outline" data-icon="room_service">room_service</span>
                                    <span class="block font-mono text-[10px] tracking-widest uppercase mt-2 text-on-surface-variant">Curated</span>
                                </div>
                                <div class="border border-outline-variant p-4 text-center bg-surface-container-low/50 hover:border-primary transition-colors">
                                    <span class="material-symbols-outlined text-outline" data-icon="policy">policy</span>
                                    <span class="block font-mono text-[10px] tracking-widest uppercase mt-2 text-on-surface-variant">Verified</span>
                                </div>
                            </div>
                        </div>
                        
                        <button id="modal-book-btn" class="relative z-10 w-full py-6 mt-4 bg-primary text-white font-headline text-xl tracking-tighter uppercase hover:bg-primary-container transition-all hover:tracking-widest duration-500 overflow-hidden group">
                            <span class="relative z-10 w-full inline-block text-center">AUTHORIZE BOOKING</span>
                            <div class="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        document.getElementById('modal-close-btn').addEventListener('click', closeWandrModal);
        document.getElementById('modal-book-btn').addEventListener('click', () => {
            showToast("Initializing Secure Booking Protocol...");
            setTimeout(closeWandrModal, 800);
        });
    };

    const openWandrModal = (data) => {
        createModalStructure();
        
        document.getElementById('modal-img').src = data.imgSrc || '';
        document.getElementById('modal-title').innerText = data.title || 'UNKNOWN';
        document.getElementById('modal-location').innerText = data.location || '[ CLASSIFIED ]';
        
        const tagEl = document.getElementById('modal-tag');
        if (data.tag) {
            tagEl.innerText = data.tag;
            tagEl.style.display = 'block';
        } else {
            tagEl.style.display = 'none';
        }
        
        const modal = document.getElementById('wandr-global-modal');
        const inner = document.getElementById('wandr-modal-inner');
        
        modal.classList.remove('opacity-0', 'pointer-events-none');
        inner.classList.remove('scale-[0.97]', 'translate-y-4');
        inner.classList.add('scale-100', 'translate-y-0');
    };

    const closeWandrModal = () => {
        const modal = document.getElementById('wandr-global-modal');
        const inner = document.getElementById('wandr-modal-inner');
        if(modal) {
            modal.classList.add('opacity-0', 'pointer-events-none');
            inner.classList.remove('scale-100', 'translate-y-0');
            inner.classList.add('scale-[0.97]', 'translate-y-4');
        }
    };

    // Global click listener for clicking outside inner modal
    document.addEventListener('click', (e) => {
        const modal = document.getElementById('wandr-global-modal');
        if (modal && e.target === modal) {
            closeWandrModal();
        }
    });

    window.openWandrModal = openWandrModal;

    // --- Dynamic Itinerary Database ---
    const itineraries = {
        japan: [
            {
                dayTitle: "DAY 01 — ARRIVAL & ZEN",
                date: "OCT 12, 2024",
                activities: [
                    { time: "09:00 AM", title: "Arrive at Kansai Intl", icon: "near_me", location: "OSAKA HARBOR", type: "LOGISTICS", delay: 0.2 },
                    { time: "01:30 PM", title: "Check-in: Ritz Carlton Kyoto", icon: "bed", location: "KAMOGAWA RIVER", type: "STAY", delay: 0.3 },
                    { time: "04:00 PM", title: "Kiyomizu-dera Temple Tour", icon: "photo_camera", location: "HIGASHIYAMA DISTRICT", type: "EXPLORE", delay: 0.4 }
                ]
            },
            {
                dayTitle: "DAY 02 — ARTISAN CRAFTS",
                date: "OCT 13, 2024",
                activities: [
                    { time: "10:00 AM", title: "Washi Paper Workshop", icon: "brush", location: "TERAMACHI ST.", type: "WORKSHOP", delay: 0.5 }
                ]
            }
        ],
        india: [
            {
                dayTitle: "DAY 01 — THE PINK CITY",
                date: "NOV 01, 2024",
                activities: [
                    { time: "10:00 AM", title: "Arrive at Jaipur Intl", icon: "near_me", location: "JAIPUR", type: "LOGISTICS", delay: 0.2 },
                    { time: "01:00 PM", title: "Check-in: Rambagh Palace", icon: "bed", location: "BHAWANI SINGH RD", type: "STAY", delay: 0.3 },
                    { time: "04:30 PM", title: "Hawa Mahal Sunset", icon: "photo_camera", location: "JOHARI BAZAAR", type: "EXPLORE", delay: 0.4 }
                ]
            },
            {
                dayTitle: "DAY 02 — FORTS & LAKES",
                date: "NOV 02, 2024",
                activities: [
                    { time: "08:00 AM", title: "Amber Fort Hike", icon: "hiking", location: "AMER", type: "EXPLORE", delay: 0.5 },
                    { time: "06:00 PM", title: "Lake Jal Mahal Dinner", icon: "restaurant", location: "MAN SAGAR LAKE", type: "DINE", delay: 0.6 }
                ]
            }
        ],
        iceland: [
            {
                dayTitle: "DAY 01 — VOLCANIC SILENCE",
                date: "DEC 10, 2024",
                activities: [
                    { time: "08:00 AM", title: "Arrive Keflavik Intl", icon: "near_me", location: "REYKJANESBAER", type: "LOGISTICS", delay: 0.2 },
                    { time: "11:00 AM", title: "Blue Lagoon Soak", icon: "pool", location: "GRINDAVÍK", type: "RELAX", delay: 0.3 },
                    { time: "03:00 PM", title: "Check-in: The Retreat", icon: "bed", location: "BLUE LAGOON", type: "STAY", delay: 0.4 }
                ]
            },
            {
                dayTitle: "DAY 02 — THE GOLDEN CIRCLE",
                date: "DEC 11, 2024",
                activities: [
                    { time: "09:00 AM", title: "Gullfoss Waterfall", icon: "water_drop", location: "HVÍTÁ CANYON", type: "EXPLORE", delay: 0.5 },
                    { time: "02:00 PM", title: "Geysir Hot Springs", icon: "volcano", location: "HAUKADALUR", type: "EXPLORE", delay: 0.6 }
                ]
            }
        ],
        italy: [
            {
                dayTitle: "DAY 01 — THE LEMON COAST",
                date: "MAY 15, 2024",
                activities: [
                    { time: "10:00 AM", title: "Arrive at Naples Intl", icon: "near_me", location: "NAPLES", type: "LOGISTICS", delay: 0.2 },
                    { time: "02:00 PM", title: "Check-in: Le Sirenuse", icon: "bed", location: "POSITANO", type: "STAY", delay: 0.3 },
                    { time: "05:00 PM", title: "Cliffside Aperitivo", icon: "local_bar", location: "POSITANO CLIFFS", type: "DINE", delay: 0.4 }
                ]
            },
            {
                dayTitle: "DAY 02 — MEDITERRANEAN BLUES",
                date: "MAY 16, 2024",
                activities: [
                    { time: "09:30 AM", title: "Private Boat to Capri", icon: "sailing", location: "MARINA GRANDE", type: "EXPLORE", delay: 0.5 },
                    { time: "01:00 PM", title: "Lunch at Da Paolino", icon: "restaurant", location: "CAPRI", type: "DINE", delay: 0.6 }
                ]
            }
        ],
        argentina: [
            {
                dayTitle: "DAY 01 — END OF THE WORLD",
                date: "JAN 05, 2025",
                activities: [
                    { time: "11:00 AM", title: "Arrive El Calafate", icon: "near_me", location: "SANTA CRUZ", type: "LOGISTICS", delay: 0.2 },
                    { time: "02:30 PM", title: "Check-in: Eolo Lodge", icon: "bed", location: "LA ANITA VALLEY", type: "STAY", delay: 0.3 },
                    { time: "04:00 PM", title: "Steppe Horseback Ride", icon: "cruelty_free", location: "PATAGONIAN STEPPE", type: "EXPLORE", delay: 0.4 }
                ]
            },
            {
                dayTitle: "DAY 02 — THE GLACIER",
                date: "JAN 06, 2025",
                activities: [
                    { time: "08:00 AM", title: "Perito Moreno Ice Trek", icon: "ac_unit", location: "LOS GLACIARES", type: "EXPLORE", delay: 0.5 },
                    { time: "04:00 PM", title: "Whiskey on Glacier Ice", icon: "local_bar", location: "PERITO MORENO", type: "RELAX", delay: 0.6 }
                ]
            }
        ]
    };

    function matchDestination(input) {
        if (!input) return 'japan';
        const str = input.toLowerCase();
        if (str.includes('india') || str.includes('rajasthan') || str.includes('jaipur')) return 'india';
        if (str.includes('iceland') || str.includes('reykjavik')) return 'iceland';
        if (str.includes('italy') || str.includes('amalfi') || str.includes('positano') || str.includes('naples')) return 'italy';
        if (str.includes('argentina') || str.includes('patagonia')) return 'argentina';
        if (str.includes('japan') || str.includes('kyoto') || str.includes('tokyo') || str.includes('osaka')) return 'japan';
        return null;
    }

    function renderItinerary(destString) {
        const container = document.getElementById('itinerary-container');
        if (!container) return;

        // Make container relative for background overlay sizing
        container.classList.add('relative');

        container.innerHTML = ''; // Clear current

        const destKey = matchDestination(destString);

        if (!destKey || !itineraries[destKey]) {
            // Render Placeholder for unknown
            container.innerHTML = `
                <div class="flex flex-col items-center justify-center p-12 border-2 border-dashed border-outline-variant bg-surface-container-low opacity-60">
                    <span class="material-symbols-outlined text-outline-variant text-4xl mb-4" data-icon="travel_explore">travel_explore</span>
                    <h3 class="font-headline text-2xl uppercase tracking-tighter mb-2">AI COMPUTING ROUTE</h3>
                    <p class="font-label text-[10px] tracking-widest text-center uppercase text-on-surface-variant max-w-[300px]">Generating optimal path for custom destination. Connection required for live routing.</p>
                </div>
            `;
            return;
        }

        const data = itineraries[destKey];
        
        // Massive background typography overlay
        const bgLayer = `
            <div class="absolute inset-x-0 -top-12 overflow-hidden select-none pointer-events-none z-0">
                <h1 class="text-[8rem] sm:text-[12rem] md:text-[20rem] font-display font-black text-white opacity-[0.02] tracking-tighter leading-none whitespace-nowrap transform -translate-x-[10%]">
                    ${destKey}
                </h1>
            </div>
        `;
        
        let itHtml = '<div class="relative z-10 w-full">';
        
        data.forEach(day => {
            let activitiesHtml = '';
            day.activities.forEach(act => {
                activitiesHtml += `
                    <li class="relative group flex items-center bg-surface/80 backdrop-blur-md border border-outline-variant p-6 transition-all duration-500 hover:border-primary hover:-translate-y-1 hover:shadow-[0_15px_40px_-10px_rgba(0,0,0,0.8)] cursor-move slide-up" style="animation-delay: ${act.delay}s">
                        <!-- Timeline Node -->
                        <div class="absolute -left-[3.45rem] w-3 h-3 bg-surface border-2 border-primary rounded-full group-hover:scale-[1.75] group-hover:bg-primary transition-all duration-300"></div>
                        
                        <div class="mr-6 flex flex-col items-center opacity-30 group-hover:opacity-100 transition-opacity hidden md:flex">
                            <span class="material-symbols-outlined" data-icon="drag_indicator">drag_indicator</span>
                        </div>
                        <div class="w-24 shrink-0">
                            <span class="font-mono text-xs text-primary font-bold">${act.time}</span>
                        </div>
                        <div class="flex-grow">
                            <h4 class="font-title text-lg uppercase font-bold tracking-tight">${act.title}</h4>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="material-symbols-outlined text-[14px] text-outline text-gray-500" data-icon="${act.icon}">${act.icon}</span>
                                <span class="font-label text-[10px] tracking-wider uppercase text-on-surface-variant">${act.location}</span>
                            </div>
                        </div>
                        <div class="hidden md:block px-4">
                            <span class="font-label text-[10px] tracking-widest text-primary font-bold uppercase ring-1 ring-primary/20 bg-primary/5 px-2 py-1 rounded-none">[ ${act.type} ]</span>
                        </div>
                    </li>
                `;
            });

            const dayHtml = `
                <div class="slide-up">
                    <div class="flex items-baseline justify-between brutal-border pb-4 mb-8">
                        <h3 class="font-headline text-4xl uppercase tracking-tighter">${day.dayTitle}</h3>
                        <span class="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">${day.date}</span>
                    </div>
                    <!-- Timeline container -->
                    <div class="relative ml-4 pl-12 border-l border-[#333] space-y-6 pb-12 group-timeline">
                        <ul class="space-y-6">
                            ${activitiesHtml}
                        </ul>
                    </div>
                </div>
            `;
            itHtml += dayHtml;
        });

        itHtml += '</div>';
        container.innerHTML = bgLayer + itHtml;
    }

    // --- Hero Search to explore.html logic ---
    const heroInput = document.getElementById('hero-search-input');
    const heroBtn = document.getElementById('hero-search-btn');

    if (heroBtn && heroInput) {
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const dest = heroInput.value.trim();
            if (dest) {
                window.location.href = `explore.html?dest=${encodeURIComponent(dest)}`;
            } else {
                showToast("Please enter a destination");
            }
        });
        
        heroInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                heroBtn.click();
            }
        });
    }

    // --- Explore.html Load & Interaction ---
    const exploreInput = document.getElementById('explore-dest-input');
    const refineBtn = document.getElementById('btn-refine-search');
    const appendBtn = document.getElementById('btn-append-activity');

    if (exploreInput && document.getElementById('itinerary-container')) {
        // Initial setup from URL
        const urlParams = new URLSearchParams(window.location.search);
        const dest = urlParams.get('dest');
        
        if (dest) {
            exploreInput.value = dest;
            setTimeout(() => showToast(`Destination set to ${dest}`), 500);
            renderItinerary(dest);
        } else {
            // Default load
            renderItinerary(exploreInput.value);
        }

        // Action when refine is clicked
        if (refineBtn) {
            refineBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const newDest = exploreInput.value.trim();
                showToast(`Search Refined for: ${newDest || 'Default'}`);
                renderItinerary(newDest);
            });
        }
        
        // Append New Activity logic
        if (appendBtn) {
            appendBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const container = document.getElementById('itinerary-container');
                // Target the last <ul> in the timeline container
                const blocks = container.querySelectorAll('div.relative.ml-4.pl-12 ul');
                if (blocks.length > 0) {
                    const lastBlock = blocks[blocks.length - 1];
                    
                    const newAct = document.createElement('li');
                    newAct.className = "relative group flex flex-col md:flex-row items-start md:items-center bg-primary/5 backdrop-blur-md border border-primary border-dashed p-6 transition-all duration-500 cursor-pointer slide-up";
                    newAct.style.animationDelay = "0.1s";
                    newAct.innerHTML = `
                        <!-- Timeline Node -->
                        <div class="absolute -left-[3.45rem] top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_15px_rgba(var(--color-primary),0.5)]"></div>
                        
                        <div class="mr-6 flex-col items-center opacity-50 hidden md:flex">
                            <span class="material-symbols-outlined" data-icon="drag_indicator">drag_indicator</span>
                        </div>
                        <div class="w-24 shrink-0 mb-4 md:mb-0">
                            <input type="time" class="bg-transparent border-b border-primary/50 text-white font-mono text-xs focus:outline-none focus:border-primary p-1 w-20" />
                        </div>
                        <div class="flex-grow w-full pr-4">
                            <input type="text" placeholder="ENTER NEW EXPERIENTIAL VECTOR" class="bg-transparent border-b border-outline-variant w-full focus:outline-none focus:border-white font-title text-lg uppercase text-white tracking-tight mb-2 placeholder:text-gray-600 transition-colors" />
                            <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-2 w-full">
                                <div class="flex items-center gap-2 w-full sm:w-1/2">
                                    <span class="material-symbols-outlined text-[14px] text-primary" data-icon="edit_location">edit_location</span>
                                    <input type="text" placeholder="LOCATION PARAMETER" class="bg-transparent border-b border-outline-variant focus:outline-none focus:border-primary font-label tracking-widest text-[10px] uppercase text-gray-400 w-full" />
                                </div>
                                <div class="flex items-center gap-2 w-full sm:w-1/2">
                                    <span class="material-symbols-outlined text-[14px] text-primary" data-icon="location_city">location_city</span>
                                    <select class="bg-transparent border-b border-outline-variant focus:outline-none focus:border-primary font-label tracking-widest text-[10px] uppercase text-gray-400 w-full">
                                        <option value="" disabled selected class="bg-[#0D0D0D]">SELECT PLANNING CITY</option>
                                        <option value="amalfi" class="bg-[#0D0D0D]">Amalfi Coast, Italy</option>
                                        <option value="kyoto" class="bg-[#0D0D0D]">Kyoto, Japan</option>
                                        <option value="paris" class="bg-[#0D0D0D]">Paris, France</option>
                                        <option value="reykjavik" class="bg-[#0D0D0D]">Reykjavik, Iceland</option>
                                        <option value="jaipur" class="bg-[#0D0D0D]">Jaipur, India</option>
                                        <option value="patagonia" class="bg-[#0D0D0D]">Patagonia, Argentina</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div class="mt-4 md:mt-0 md:ml-4 w-full md:w-auto flex justify-end">
                            <button class="bg-primary text-white font-label text-[10px] tracking-widest px-4 py-2 hover:bg-primary-container transition-colors" onclick="showToast('Activity committed to vector module.')">
                                COMMIT
                            </button>
                        </div>
                    `;
                    lastBlock.appendChild(newAct);
                    showToast("Blank Activity Matrix Activated");

                    // Smooth scroll to the newly added item
                    setTimeout(() => {
                        newAct.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 100);
                } else {
                    showToast("Cannot append: No itinerary structure loaded. Run a search first.");
                }
            });
        }
    }

    // --- Carousel Controls (Trending Destinations in index.html) ---
    const btnLeft = document.getElementById('btn-scroll-left');
    const btnRight = document.getElementById('btn-scroll-right');
    const carouselContainer = document.getElementById('carousel-container');

    if (btnLeft && btnRight && carouselContainer) {
        btnLeft.addEventListener('click', (e) => {
            e.preventDefault();
            carouselContainer.scrollBy({ left: -320, behavior: 'smooth' });
        });
        btnRight.addEventListener('click', (e) => {
            e.preventDefault();
            carouselContainer.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }

    // --- Universal Feedback Fallback via Event Delegation ---
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn) {
            // Check if button has specific handlers attached elsewhere
            if (!btn.id || (!btn.id.includes('hero') && !btn.id.includes('scroll') && !btn.id.includes('refine') && !btn.id.includes('append') && !btn.id.includes('modal-close') && !btn.id.includes('modal-book'))) {
                if (!btn.hasAttribute('onclick')) {
                    let actionText = btn.innerText.trim();
                    if (actionText.toLowerCase().includes('plan')) {
                        showToast("Planning modules loading...");
                    } else if (actionText.toLowerCase().includes('join') || actionText.toLowerCase().includes('circle')) {
                        e.preventDefault();
                        showToast("Successfully joined the Circle!");
                    } else if (actionText.toLowerCase().includes('book')) {
                        showToast("Booking protocol activated.");
                    } else if (actionText.toLowerCase().includes('search')) {
                        showToast("Search parameters updated.");
                    } else if (actionText === "→") {
                        e.preventDefault();
                        showToast("Subscription received.");
                    } else if (actionText === "COMMIT") {
                        e.preventDefault();
                        showToast("Activity committed to vector module.");
                    } else if (actionText) {
                        showToast(`[ ${actionText} ] initialized.`);
                    } else {
                        showToast("System action acknowledged.");
                    }
                }
            }
        }

        const dummyLink = e.target.closest('a[href="#"]');
        if (dummyLink) {
            e.preventDefault();
            let actionText = dummyLink.innerText.trim();
            if(!actionText && dummyLink.querySelector('.material-symbols-outlined')) {
                actionText = "TOOL";
            }
            showToast(`${actionText || "Feature"} coming soon!`);
        }
    });

    // --- Bind Card Modal Interactions ---
    const bindCardModal = () => {
        // Find article cards (deals) and min-w carousel cards (trending)
        const cards = document.querySelectorAll('article.group, .group.cursor-pointer, .min-w-\\[320px\\]');
        
        cards.forEach(card => {
            // Check if card has an image to ensure it's a detail card
            const img = card.querySelector('img');
            if(img) {
                // Ensure the card looks clickable
                card.style.cursor = 'pointer';
                
                card.addEventListener('click', (e) => {
                    // Prevent default if they clicked an interior link or icon
                    if (e.target.tagName === 'A' || e.target.closest('a') || e.target.tagName === 'BUTTON' || e.target.closest('button')) {
                        return; // Let native handlers take over
                    }
                    
                    e.preventDefault();
                    
                    const titleEl = card.querySelector('h3');
                    const locEl = card.querySelector('span.font-mono');
                    const tagEl = card.querySelector('.bg-wandr-red');
                    
                    const data = {
                        imgSrc: img.src,
                        title: titleEl ? titleEl.innerText : 'PREMIUM SELECTION',
                        location: locEl ? locEl.innerText : '[ VERIFIED LOCATION ]',
                        tag: tagEl ? tagEl.innerText : null
                    };
                    
                    openWandrModal(data);
                });
            }
        });
    };
    
    // Slight delay to ensure DOM is fully parsed
    setTimeout(bindCardModal, 200);

});
