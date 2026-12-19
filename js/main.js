
// ========================================
// TRANSLATIONS
// ========================================

const T = {
    ka: {
        maintitle: "ნატალია გელიტაშვილი",
        home: "მთავარი",
        stem: "STEAM კლუბი",
        rob: "რობოტიკის კლუბი",
        proj: "პროექტები",
        news: "სიახლეები",
        about: "ჩემს შესახებ",
        contact: "კონტაქტი",

        h1a: "ვიკვლევთ,",
        h1b: "ვქმნით,",
        h1c: "ვსწავლობთ!",

        page1: "განათლება / ტექნოლოგია / შემოქმედება",

        section1: "01 / გამოცდილება",
        section2: "02 / სწავლა და აღმოჩენა",
        section3: "03 / სიახლეები",
        clubs: "ჩვენი კლუბები",

        sub: "მე ვარ ნატალია გელიტაშვილი, კომპიუტერული ტექნოლოგიების მასწავლებელი და ტრენერი. ვქმნი ინტერაქტიულ სასწავლო რესურსებს, ვხელმძღვანელობ STEAM-ისა და რობოტიკის კლუბებს და მოსწავლეებთან ერთად ვაქცევ იდეებს რეალურ პროექტებად.",

        b1: "კონტაქტი",
        b2: "პროექტები",
        photo: "აქ განთავსდება ნატალიას ფოტო (STEAM მაისურით)",

        s1: "წელი განათლების სფეროში",
        s2: "წელი კომპიუტერული ტექნოლოგიების სწავლების გამოცდილება",
        s3: "წელი მათემატიკის სწავლების გამოცდილება",
        s4: "საგანმანათლებლო კლუბი",

        intro: "ცნობისმოყვარეობიდან აღმოჩენამდე",
        intro2: "ჩემი გზა განათლებაში",

        g79: "VII-IX კლასები",
        g46: "IV-VI კლასები",

        latest: "ბოლო სიახლეები",
        empty: "სიახლეები ჯერ არ არის გამოქვეყნებული.",
        emptyProjects: "პროექტები ჯერ არ არის გამოქვეყნებული.",

        rights: "© ნატალია გელიტაშვილი",

        sent: "შეტყობინება წარმატებით გაიგზავნა.",
        error: "შეცდომა. გთხოვთ, სცადოთ თავიდან.",
        notConfigured: "სერვისი ჯერ არ არის გამართული.",

        stemdesc: "მეცნიერება · ტექნოლოგია · ინჟინერია · ხელოვნება · მათემატიკა",
        robotdesc: "დიზაინი · ინჟინერია · რობოტიკა",
        view: "გაიცანით კლუბი ↗",
        
        mainfooter: "ტექნოლოგიკა.",
        brandSub: "ნატალია გელიტაშვილის საგანმანათლებლო სივრცე",
    },

      en: {
        maintitle: "NATALIA GELITASHVILI",
        home: "Home",
        stem: "STEAM Club",
        rob: "Robotics Club",
        proj: "Projects",
        news: "News",
        contact: "Contact",

        h1a: "We Explore,",
        h1b: "We Create,",
        h1c: "We Learn!",

        page1: "EDUCATION / TECHNOLOGY / CREATIVITY",

        section1: "01 / EXPERIENCE",
        section2: "02 / LEARNING & DISCOVERY",
        section3: "03 / NEWS",
        clubs: "Our Clubs",

        sub: "I am Natalia Gelitashvili, a Computer Technology teacher and trainer. I create interactive learning resources, lead STEAM and Robotics clubs, and turn ideas into real projects together with my students.",

        b1: "Contact",
        b2: "Projects",
        photo: "Natalia's photo (in her STEAM shirt) goes here",

        s1: "years in education",
        s2: "years teaching computer technology",
        s3: "years teaching mathematics",
        s4: "educational clubs",

        intro: "From curiosity to discovery",
        intro2: "My journey in education",

        g79: "Grades VII-IX",
        g46: "Grades IV-VI",

        latest: "Latest news",
        empty: "No news published yet.",
        emptyProjects: "No projects published yet.",

        rights: "© Natalia Gelitashvili",

        sent: "Message sent successfully.",
        error: "Error. Please try again.",
        notConfigured: "The service is not configured yet.",

        stemdesc: "SCIENCE · TECHNOLOGY · ENGINEERING · ART · MATHEMATICS",
        robotdesc: "DESIGN · ENGINEERING · ROBOTICS",
        view: "Explore club ↗",
        
        mainfooter: "TECHNOLOGIC.",
        brandSub: "by Natalia Gelitashvili",
    }
};


// ========================================
// LANGUAGE SETTINGS
// ========================================

let lang = localStorage.getItem("lang") || "ka";

const languageButton = document.querySelector(".lang");

function apply() {
    document.documentElement.lang = lang;

    // Elements using translation keys
    document.querySelectorAll("[data-i]").forEach(element => {
        const key = element.dataset.i;

        if (T[lang][key] !== undefined) {
            element.textContent = T[lang][key];
        }
    });

    // Elements with manually provided translations
    document.querySelectorAll("[data-en]").forEach(element => {
        if (element.dataset.ka === undefined) {
            element.dataset.ka = element.textContent;
        }

        element.textContent =
            lang === "en"
                ? element.dataset.en
                : element.dataset.ka;
    });

    if (languageButton) {
        languageButton.textContent = lang === "ka" ? "EN" : "ქართ";
    }

    loadNews();
    loadProjects();
    loadArticle();
}

if (languageButton) {
    languageButton.addEventListener("click", () => {
        lang = lang === "ka" ? "en" : "ka";

        localStorage.setItem("lang", lang);

        apply();
    });
}


// ========================================
// HTML ESCAPING
// ========================================

const esc = value => {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
};


// ========================================
// HEADER AND MOBILE NAVIGATION
// ========================================

const header = document.querySelector("header");
const nav = document.querySelector("nav");
const burger = document.querySelector(".burger");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("solid", window.scrollY > 40);
    }
}, { passive: true });

if (burger && nav) {
    burger.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        burger.setAttribute("aria-expanded", isOpen);
    });

    nav.addEventListener("click", event => {
        if (event.target.closest("a")) {
            nav.classList.remove("open");
            burger.setAttribute("aria-expanded", "false");
        }
    });
}


// ========================================
// SCROLL REVEAL AND COUNTERS
// ========================================

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");

                entry.target.querySelectorAll("[data-n]").forEach(count);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05
    });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });
}

function count(element) {
    const target = Number(element.dataset.n);

    if (!Number.isFinite(target) || target <= 0) return;

    let current = 0;

    const timer = setInterval(() => {
        current++;

        element.textContent = current;

        if (current >= target) {
            clearInterval(timer);
        }
    }, 80);
}


// ========================================
// SUPABASE CONNECTION
// ========================================

function getConfig() {
    return window.CFG || {};
}

async function query(table, filters = "") {
    const config = getConfig();

    if (!config.SUPABASE_URL || !config.SUPABASE_ANON_KEY) {
        throw new Error("Supabase is not configured.");
    }

    const response = await fetch(
        `${config.SUPABASE_URL}/rest/v1/${table}?${filters}`,
        {
            headers: {
                apikey: config.SUPABASE_ANON_KEY
            }
        }
    );

    if (!response.ok) {
        throw new Error(`Supabase error: ${response.status}`);
    }

    return response.json();
}


// ========================================
// DATE FORMATTING
// ========================================

function formatDate(date) {
    if (!date) return "";

    return new Date(date).toLocaleDateString(
        lang === "ka" ? "ka-GE" : "en-GB"
    );
}


// ========================================
// NEWS AND PROJECT CARDS
// ========================================

function createCard(item, url) {
    const title = item[`title_${lang}`] || "";
    const description = item[`description_${lang}`] || "";

    const date = item.published_at
        ? formatDate(item.published_at)
        : (item.year || "");

    const category = item.category || "";

    return `
        <a class="card" href="${url}">
            <div class="img">

                ${item.main_image
                    ? `<img loading="lazy" src="${esc(item.main_image)}" alt="">`
                    : ""
                }

                ${category
                    ? `<span class="badge ${esc(category)}">${esc(category.toUpperCase())}</span>`
                    : ""
                }

            </div>

            <div class="tx">
                <time>${esc(date)}</time>

                <h3>${esc(title)}</h3>

                <p>${esc(description)}</p>
            </div>
        </a>
    `;
}


// ========================================
// LOAD NEWS AND PROJECTS
// ========================================

async function loadList(element, table, filters, url) {
    if (!element) return;

    // Safely destroy Slick BEFORE wiping innerHTML (prevents crash on language switch)
    if (window.jQuery && $(element).hasClass("slick-initialized")) {
        $(element).slick("unslick");
    }

    const isProjects = table === "projects";
    const emptyMessage = isProjects ? T[lang].emptyProjects : T[lang].empty;

    element.innerHTML = `<p class="note">${emptyMessage}</p>`;

    try {
        let queryFilters = `select=*${filters}`;

        if (element.dataset.cat) {
            queryFilters += `&category=eq.${encodeURIComponent(element.dataset.cat)}`;
        }

        queryFilters += `&limit=${Number(element.dataset.limit) || 50}`;

        const data = await query(table, queryFilters);

        if (!Array.isArray(data) || data.length === 0) {
            element.innerHTML = `<p class="note">${emptyMessage}</p>`;
            return;
        }

        element.innerHTML = data.map(item => {
            return createCard(item, `${url}${encodeURIComponent(item.id)}`);
        }).join("");

        // Only turn #news into a slider on the homepage (.latest-section)
        if (element.id === "news" && element.closest(".latest-section")) {
            initNewsSlider();
        }

    } catch (error) {
        console.error(error);
        element.innerHTML = `<p class="note">${emptyMessage}</p>`;
    }
}


function loadNews() {
    const box = document.getElementById("news");

    return loadList(
        box,
        "news",
        "&status=eq.published&order=published_at.desc",
        "news-detail.html?id="
    );
}

function loadProjects() {
    const box = document.getElementById("projects");

    return loadList(
        box,
        "projects",
        "&order=created_at.desc",
        "project.html?id="
    );
}


// ========================================
// INDIVIDUAL NEWS ARTICLE
// ========================================

async function loadArticle() {
    const box = document.getElementById("article");

    if (!box) return;

    const id = new URLSearchParams(window.location.search).get("id");

    if (!id) {
        box.innerHTML = `<p class="note">404</p>`;
        return;
    }

    box.innerHTML = `<p class="note">${T[lang].empty}</p>`;

    try {
        const data = await query(
            "news",
            `id=eq.${encodeURIComponent(id)}&status=eq.published&select=*`
        );

        const article = data[0];

        if (!article) {
            box.innerHTML = `<p class="note">404</p>`;
            return;
        }

        const title = article[`title_${lang}`] || "";
        const content =
            article[`content_${lang}`] ||
            article[`description_${lang}`] ||
            "";

        const category = article.category || "";
        const gallery = Array.isArray(article.gallery) ? article.gallery.filter(Boolean) : [];

        box.innerHTML = `
            ${article.main_image
                ? `<div class="art-hero">
                    <img src="${esc(article.main_image)}" alt="${esc(title)}">
                </div>`
                : ""
            }

            <div class="art-content">
                <div class="art-meta">
                    <time>${esc(formatDate(article.published_at))}</time>
                    ${category
                        ? `<span class="badge ${esc(category)}">${esc(category.toUpperCase())}</span>`
                        : ""
                    }
                </div>

                <h2>${esc(title)}</h2>

                <div class="art-body">
                    <p>${esc(content).replace(/\n/g, "<br>")}</p>
                </div>
            </div>

            ${gallery.length > 0
                ? `<div class="art-gallery">
                    <div class="gallery-thumbs" role="list">
                        ${gallery.map((image, index) => `
                            <button
                                type="button"
                                class="gallery-thumb ${index === 0 ? "active" : ""}"
                                data-src="${esc(image)}"
                                aria-label="View photo ${index + 1}"
                            >
                                <img loading="lazy" src="${esc(image)}" alt="">
                            </button>
                        `).join("")}
                    </div>

                    <div class="gallery-stage">
                        <img id="gallery-main" src="${esc(gallery[0])}" alt="${esc(title)}">
                    </div>
                </div>`
                : ""
            }
        `;

        // Wire up thumbnail clicks to swap the full-size preview
        const mainImg = box.querySelector("#gallery-main");
        const thumbs = box.querySelectorAll(".gallery-thumb");

        if (mainImg && thumbs.length) {
            thumbs.forEach(thumb => {
                thumb.addEventListener("click", () => {
                    mainImg.src = thumb.dataset.src;
                    thumbs.forEach(t => t.classList.remove("active"));
                    thumb.classList.add("active");
                });
            });
        }

    } catch (error) {
        console.error(error);
        box.innerHTML = `<p class="note">${T[lang].empty}</p>`;
    }
}



// ========================================
// NEWS AND PROJECT FILTERS
// ========================================

document.querySelectorAll(".filters").forEach(filterGroup => {
    filterGroup.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {

            filterGroup.querySelectorAll("button").forEach(item => {
                item.classList.toggle("on", item === button);
            });

            const target = document.getElementById("news") ||
                           document.getElementById("projects");

            if (!target) return;

            if (button.dataset.f) {
                target.dataset.cat = button.dataset.f;
            } else {
                delete target.dataset.cat;
            }

            if (target.id === "news") {
                loadNews();
            } else {
                loadProjects();
            }
        });
    });
});


// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.getElementById("cf");

if (contactForm) {
    contactForm.addEventListener("submit", async event => {
        event.preventDefault();

        const status = document.getElementById("st");
        const config = getConfig();

        const formData = Object.fromEntries(
            new FormData(contactForm)
        );

        if (!config.SUPABASE_URL || !config.SUPABASE_ANON_KEY) {
            status.textContent = T[lang].notConfigured;
            return;
        }

        status.textContent = "";

        try {
            const response = await fetch(
                `${config.SUPABASE_URL}/rest/v1/messages`,
                {
                    method: "POST",

                    headers: {
                        apikey: config.SUPABASE_ANON_KEY,
                        "Content-Type": "application/json",
                        Prefer: "return=minimal"
                    },

                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        subject: formData.subject,
                        body: formData.body
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Message could not be sent.");
            }

            status.textContent = T[lang].sent;

            contactForm.reset();

        } catch (error) {
            console.error(error);

            status.textContent = T[lang].error;
        }
    });
}

    function initNewsSlider() {
    const $news = $('#news');

    // Prevent double-init crash if cards get re-rendered (e.g., language switch)
    if ($news.hasClass('slick-initialized')) {
        $news.slick('unslick');
    }

    $news.slick({
        dots: false,
        arrows: true,
        infinite: true,
        speed: 400,
        slidesToShow: 3,       // Must be odd for centerMode
        slidesToScroll: 1,     // Smooth 1-by-1 autoplay
        centerMode: true,
        centerPadding: '60px',
        autoplay: true,
        autoplaySpeed: 2500,   // 2000ms is slightly frantic for reading headlines
        pauseOnHover: true,    // Don't rip a card away while someone is reading it
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    centerPadding: '0'
                }
            },
            {
                breakpoint: 768,
                settings: {
                    arrows: false,
                    slidesToShow: 1,
                    centerMode: true,
                    centerPadding: '0'
                }
            },
            {
                breakpoint: 480,
                settings: {
                    arrows: false,
                    slidesToShow: 1,
                    centerMode: true,
                    centerPadding: '0'
                }
            }
        ]
    });
}

// ========================================
// INITIALIZE WEBSITE
// ========================================

apply();
