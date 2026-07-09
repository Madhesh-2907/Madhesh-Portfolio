// script.js

const roles = [
    'Software Developer',
    'Web Developer',
    'Java Developer'
];
const CLOUD_DATA = {
    loadUrl: '',
    authHeaderName: 'Authorization',
    authToken: ''
};
const typingText = document.querySelector('.typing-text');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const fallbackContent = {
    profile: {
        name: 'Madhesh Kumar C',
        subtitle: 'HELLO, I AM',
        role: 'Software Developer',
        about: 'Motivated Computer Science student building modern software and web experiences.',
        description: 'Motivated Computer Science student building modern software and web experiences. I focus on clean code, responsive design, and real-world solutions for campus and internship-ready projects.',
        image: 'images/profile.jpg',
        resume: 'assets/resume.pdf',
        roles: ['Software Developer', 'Web Developer', 'Java Developer']
    },
    education: [
        { period: '2024 - 2028', title: 'B.E. Computer Science and Engineering', institution: 'Bannari Amman Institute of Technology, Sathyamangalam' },
        { period: '87%', title: 'HSC', institution: 'B.M.C. Matriculation Higher Secondary School' },
        { period: '89.4%', title: 'SSLC', institution: 'B.M.C. Matriculation Higher Secondary School' }
    ],
    skills: [
        {
            category: 'Frontend Development',
            description: 'Building responsive UI with clean structure and visual polish.',
            items: [
                { name: 'HTML', progress: 95 },
                { name: 'CSS', progress: 90 },
                { name: 'JavaScript', progress: 85 }
            ]
        },
        {
            category: 'Programming',
            description: 'Problem solving and algorithms using modern coding practices.',
            items: [
                { name: 'C', progress: 88 },
                { name: 'Python', progress: 80 },
                { name: 'Java', progress: 78 }
            ]
        },
        {
            category: 'Tools & Platforms',
            description: 'Version control, editor workflows, and collaboration tools.',
            items: [
                { name: 'Git', progress: 92 },
                { name: 'GitHub', progress: 88 },
                { name: 'VS Code', progress: 90 }
            ]
        }
    ],
    projects: [
        {
            name: 'ToDo-App',
            description: 'A dynamic todo planner application with status tracking.',
            tech: 'CSS, HTML, JavaScript',
            demo: '',
            github: 'https://github.com/Madhesh-2907/ToDo-App'
        },
        {
            name: 'bookshy',
            description: 'Digital book logging web utility built using vanilla stack.',
            tech: 'HTML, CSS, JavaScript',
            demo: '',
            github: 'https://github.com/Madhesh-2907/bookshy'
        },
        {
            name: 'InsurNova',
            description: 'A premium fintech insurance dashboard prototype.',
            tech: 'JavaScript, TailWindCSS, React',
            demo: 'https://insur-nova.vercel.app',
            github: 'https://github.com/Madhesh-2907/InsurNova'
        }
    ],
    certificates: [
        { title: 'C Programming', description: 'Offline course focused on foundational programming concepts and C language fundamentals.' },
        { title: 'Python Basics', description: 'Offline course on Python syntax, data structures, and scripting for real-world tasks.' },
        { title: 'Java Fundamentals', description: 'Offline training on object-oriented programming and Java application development.' },
        { title: 'Typewriting', description: 'Certified at Junior & Senior Level for typing speed and accuracy.' }
    ],
    achievements: [
        { title: 'Smart India Hackathon', description: 'Participant in a national-level innovation challenge focused on problem-solving and prototype development.' },
        { title: 'K-Hacks', description: 'Participated in a hackathon event to collaborate, prototype, and present technical ideas.' },
        { title: 'Coding Achievements', description: 'Dedicated to continuous improvement through problem solving, competitive practice, and project development.' }
    ],
    contact: {
        phone: '+91 6381881644',
        email: 'c.madheshkumar2006@gmail.com',
        location: 'Sathyamangalam, Tamil Nadu',
        github: 'https://github.com/Madhesh-2907',
        linkedin: 'https://linkedin.com/in/madheshkumar',
        leetcode: 'https://leetcode.com/madheshkumar',
        hackerrank: 'https://hackerrank.com/madheshkumar'
    }
};
const loadingScreen = document.getElementById('loading-screen');
const progressBar = document.getElementById('progress-bar');
const scrollTopButton = document.getElementById('scroll-top');
const navLinks = document.querySelectorAll('.nav_links li a');
const sections = document.querySelectorAll('main section');
const mobileMenuCheckbox = document.getElementById('check');
const form = document.getElementById('contact-form');
let skillSpans = document.querySelectorAll('.skill_bar .progress span');

let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
    const currentTypingText = document.querySelector('.typing-text');
    if (!currentTypingText) return;

    const activeRoles = (window.profileRoles && window.profileRoles.length) ? window.profileRoles : roles;
    const current = activeRoles[typingIndex];
    const currentText = isDeleting
        ? current.substring(0, charIndex - 1)
        : current.substring(0, charIndex + 1);

    currentTypingText.textContent = currentText;

    if (!isDeleting && currentText === current) {
        setTimeout(() => { isDeleting = true; typeRole(); }, 1500);
        return;
    }

    if (isDeleting && currentText === '') {
        isDeleting = false;
        typingIndex = (typingIndex + 1) % activeRoles.length;
    }

    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
    const speed = isDeleting ? 70 : 120;
    setTimeout(typeRole, speed);
}

function revealOnScroll() {
    const revealElements = document.querySelectorAll('[data-reveal]:not(.active)');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.closest('.skills_section')) {
                    animateSkillBars();
                }
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => revealObserver.observe(element));
}

function animateSkillBars() {
    skillSpans = document.querySelectorAll('.skill_bar .progress span');
    skillSpans.forEach(span => {
        const progress = span.dataset.progress;
        span.style.width = `${progress}%`;
    });
}

function handleScroll() {
    const scrollPosition = window.scrollY;
    const windowHeight = document.body.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(scrollPosition / windowHeight) * 100}%`;

    if (scrollPosition > 500) {
        scrollTopButton.classList.add('show');
    } else {
        scrollTopButton.classList.remove('show');
    }

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}

function setupSmoothLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {
            if (anchor.getAttribute('href') === '#') return;
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            if (mobileMenuCheckbox.checked) {
                mobileMenuCheckbox.checked = false;
            }
        });
    });
}

function setupTheme() {
    
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark');
        themeToggle.innerHTML = '<i class="ri-sun-line"></i>';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark');
        const isDark = body.classList.contains('dark');
        themeToggle.innerHTML = isDark ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    });
}

function setupScrollTop() {
    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function closeMobileMenuOnLinkClick() {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenuCheckbox.checked) {
                mobileMenuCheckbox.checked = false;
            }
        });
    });
}

function setupFormValidation() {
    const formSuccess = document.getElementById('form-success');

    form.addEventListener('submit', event => {
        event.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        let valid = true;

        form.querySelectorAll('.form_group').forEach(group => {
            const input = group.querySelector('input, textarea');
            const error = group.querySelector('.error_message');
            if (!input.value.trim()) {
                error.textContent = `${input.previousElementSibling.textContent} is required.`;
                valid = false;
            } else {
                error.textContent = '';
            }
        });

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailError = form.querySelector('#email').closest('.form_group').querySelector('.error_message');
        if (email && !emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email address.';
            valid = false;
        }

        if (!valid) {
            formSuccess.textContent = '';
            return;
        }

        formSuccess.textContent = 'Thank you! Your message has been sent successfully.';
        form.reset();
    });
}

function buttonRippleEffect() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (event) {
            const circle = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${event.clientX - this.getBoundingClientRect().left - radius}px`;
            circle.style.top = `${event.clientY - this.getBoundingClientRect().top - radius}px`;
            circle.classList.add('ripple');
            const ripple = this.getElementsByClassName('ripple')[0];
            if (ripple) ripple.remove();
            this.appendChild(circle);
        });
    });
}

function init() {
    typeRole();
    setupTheme();
    setupSmoothLinks();
    revealOnScroll();
    setupScrollTop();
    closeMobileMenuOnLinkClick();
    setupFormValidation();
    buttonRippleEffect();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
        }, 600);
    });
    // safety: ensure loading screen hides even if something else blocks the load handler
    setTimeout(() => {
        try {
            if (loadingScreen && loadingScreen.style.visibility !== 'hidden') {
                loadingScreen.style.opacity = '0';
                loadingScreen.style.visibility = 'hidden';
            }
        } catch (e) {}
    }, 2500);
    // apply any saved admin edits immediately and listen for storage changes
    loadCloudPortfolio();
    window.addEventListener('storage', (e) => {
        if (e.key === 'portfolioAdminData' && e.newValue) {
            try {
                const data = JSON.parse(e.newValue);
                applyPortfolioData(data);
            } catch (err) {}
        }
    });
}

function getStoredPortfolioData() {
    try {
        const saved = localStorage.getItem('portfolioAdminData') || localStorage.getItem('portfolioPreviewData');
        if (saved) return JSON.parse(saved);
    } catch (e) {}
    return null;
}

function normalizeLink(link, fallback = '#') {
    if (!link) return fallback;
    return /^https?:\/\//i.test(link) ? link : `https://${link}`;
}

async function loadCloudPortfolio() {
    // prefer a server-provided static data file if present (so the portfolio shows immediately)
    // When the page is opened via file:// protocol the browser treats the origin as 'null'
    // and will block fetch() for local files due to CORS/security. Avoid that fetch in
    // file:// context and fall back to localStorage or bundled defaults.
    if (window.location.protocol !== 'file:') {
        try {
            const resp = await fetch('portfolio-data.json', {cache: 'no-cache'});
            if (resp.ok) {
                const json = await resp.json();
                applyPortfolioData(json);
                return;
            }
        } catch (e) {
            console.debug('portfolio-data.json fetch skipped/failed:', e && e.message ? e.message : e);
        }
    } else {
        console.warn('Running from file:// — skipping fetch of portfolio-data.json due to browser security; run a local HTTP server for full functionality.');
    }

    const localData = getStoredPortfolioData();
    if (localData) {
        applyPortfolioData(localData);
    } else {
        // No stored data and either fetching was skipped or failed — ensure UI shows defaults
        applyPortfolioData(fallbackContent);
    }
    if (!CLOUD_DATA.loadUrl) return;
    try {
        const response = await fetch(CLOUD_DATA.loadUrl, {
            headers: {
                'Content-Type': 'application/json',
                ...(CLOUD_DATA.authToken ? { [CLOUD_DATA.authHeaderName]: CLOUD_DATA.authToken } : {})
            },
            cache: 'no-cache'
        });
        if (!response.ok) throw new Error(`Cloud portfolio load failed: ${response.status}`);
        const data = await response.json();
        if (data) {
            const mergedData = {
                ...localData,
                ...data,
                profile: { ...(localData?.profile || {}), ...(data.profile || {}) },
                contact: { ...(localData?.contact || {}), ...(data.contact || {}) }
            };
            applyPortfolioData(mergedData);
        }
    } catch (error) {
        console.warn('Cloud portfolio load error:', error);
    }
}

function applyPortfolioData(data) {
    if (!data) return;
    const profile = data.profile || fallbackContent.profile;
    const safeData = {
        ...fallbackContent,
        ...data,
        profile: { ...fallbackContent.profile, ...(data.profile || {}) },
        education: Array.isArray(data.education) && data.education.length ? data.education : fallbackContent.education,
        skills: Array.isArray(data.skills) && data.skills.length ? data.skills : fallbackContent.skills,
        projects: Array.isArray(data.projects) && data.projects.length ? data.projects : fallbackContent.projects,
        certificates: Array.isArray(data.certificates) && data.certificates.length ? data.certificates : fallbackContent.certificates,
        achievements: Array.isArray(data.achievements) && data.achievements.length ? data.achievements : fallbackContent.achievements,
        contact: { ...fallbackContent.contact, ...(data.contact || {}) }
    };
    const titleEl = document.getElementById('home-title');
    const subtitleEl = document.getElementById('home-subtitle');
    const roleEl = document.getElementById('home-role');
    const descEl = document.getElementById('home-description');
    const heroImage = document.getElementById('hero-image');
    const resumeEl = document.getElementById('resume-download');
    const resumeSectionEl = document.querySelector('#resume .resume_card a');
    const aboutSummaryEl = document.getElementById('about-summary');
    const aboutStatsEl = document.getElementById('about-stats');
    const aboutSkillTagsEl = document.getElementById('about-skill-tags');
    const skillsGrid = document.getElementById('skills-grid');
    const projectsGrid = document.getElementById('projects-grid');
    const certificationsGrid = document.getElementById('certifications-grid');
    const achievementsGrid = document.getElementById('achievements-grid');

    // Debug info to help diagnose missing content
    try {
        console.debug('applyPortfolioData:', {
            education: (safeData.education || []).length,
            skills: (safeData.skills || []).length,
            projects: (safeData.projects || []).length,
            certificates: (safeData.certificates || []).length,
            achievements: (safeData.achievements || []).length,
            profileImage: safeData.profile?.image
        });
    } catch (e) {}
    
    const contactPhoneText = document.getElementById('contact-phone-text');
    const contactEmailText = document.getElementById('contact-email-text');
    const contactLocationText = document.getElementById('contact-location-text');
    const profilesGrid = document.getElementById('profiles-grid');
    if (titleEl) titleEl.textContent = profile.name || titleEl.textContent;
    if (subtitleEl) subtitleEl.textContent = profile.subtitle || subtitleEl.textContent;
    if (roleEl) {
        const roleText = profile.role || 'Software Developer';
        const roleSpan = roleEl.querySelector('.typing-text') || document.createElement('span');
        roleSpan.className = 'typing-text';
        roleSpan.textContent = roleText;
        roleEl.innerHTML = 'A ';
        roleEl.appendChild(roleSpan);
    }
    if (descEl) descEl.textContent = profile.description || descEl.textContent;
    if (heroImage && profile.image) heroImage.src = profile.image;
    if (resumeEl) resumeEl.href = 'assets/resume.pdf';
    if (resumeSectionEl) resumeSectionEl.href = 'assets/resume.pdf';
    if (aboutSummaryEl) aboutSummaryEl.textContent = profile.about || aboutSummaryEl.textContent;

    // Load active Roles for typewriter
    window.profileRoles = profile.roles || fallbackContent.profile.roles || roles;

    // Render education details dynamically
    const aboutEducationList = document.getElementById('about-education-list');
    if (aboutStatsEl && safeData.education) {
        aboutStatsEl.innerHTML = safeData.education.map(edu => `
            <div>
                <span>${edu.period || ''}</span>
                <p style="font-weight:600; margin:4px 0 2px;">${edu.title || ''}</p>
                <p style="margin:0; font-size:0.9rem; opacity:0.8;">${edu.institution || ''}</p>
            </div>
        `).join('');
    }
    if (aboutEducationList && safeData.education) {
        aboutEducationList.innerHTML = safeData.education.map(edu => `
            <li><strong>${edu.title || ''}</strong> — ${edu.institution || ''} | ${edu.period || ''}</li>
        `).join('');
    }

    // Render Skills tags
    let skillItems = [];
    if (Array.isArray(safeData.skills)) {
        if (safeData.skills.length && typeof safeData.skills[0] === 'string') {
            skillItems = safeData.skills;
        } else {
            skillItems = safeData.skills.flatMap(cat => cat.items ? cat.items.map(i => i.name) : []);
        }
    }
    if (aboutSkillTagsEl && skillItems.length) {
        aboutSkillTagsEl.innerHTML = skillItems.map(skill => `<li>${skill}</li>`).join('');
    }

    // Render skills categories and progress bars grid
    if (skillsGrid && Array.isArray(safeData.skills)) {
        if (safeData.skills.length && typeof safeData.skills[0] !== 'string') {
            skillsGrid.innerHTML = safeData.skills.map(cat => {
                const itemsHtml = (cat.items || []).map(item => `
                    <div class="skill_bar">
                        <span>${item.name || ''}</span>
                        <div class="progress"><span data-progress="${item.progress || 0}"></span></div>
                    </div>
                `).join('');
                return `
                    <article class="skill_card glass_card" data-reveal>
                        <h3>${cat.category || ''}</h3>
                        <p>${cat.description || ''}</p>
                        ${itemsHtml}
                    </article>
                `;
            }).join('');
            
            // Re-fetch progress bars and trigger animation
            skillSpans = document.querySelectorAll('.skill_bar .progress span');
            animateSkillBars();
        }
    }

    // Render projects dynamically
    if (projectsGrid) {
        projectsGrid.innerHTML = safeData.projects.map(project => `
            <article class="project_card glass_card" data-reveal>
                <div class="project_image" ${project.image ? `style="background-image:url('${project.image}');background-size:cover;background-position:center"` : `style="background-color: #f3f4f6; display:flex; align-items:center; justify-content:center; min-height:160px;"`}>
                    ${project.image ? '' : `<span style="color:#94a3b8">${project.name || 'Project'}</span>`}
                </div>
                <div class="project_info">
                    <h3>${project.name || 'Project'}</h3>
                    <p>${project.description || 'Updated from admin.'}</p>
                    <p class="project_tags">${project.tech || ''}</p>
                    <div class="project_actions">
                        <a href="${project.demo || '#'}" class="btn btn_outline">GitHub</a>
                    </div>
                </div>
            </article>
        `).join('');
    }

    // Ensure certificates and achievements fall back to defaults when empty or containing only blank fields
    const certs = Array.isArray(safeData.certificates) && safeData.certificates.filter(cert => cert && (typeof cert === 'string' ? cert.trim() : cert.title?.trim())).length 
        ? safeData.certificates.filter(cert => cert && (typeof cert === 'string' ? cert.trim() : cert.title?.trim())) 
        : fallbackContent.certificates;
    const achs = Array.isArray(safeData.achievements) && safeData.achievements.some(item => item && (item.title?.trim() || item.description?.trim()))
        ? safeData.achievements.filter(item => item && (item.title?.trim() || item.description?.trim()))
        : fallbackContent.achievements;

    if (certificationsGrid) {
        certificationsGrid.innerHTML = certs.map(cert => `
            <article class="cert_card glass_card" data-reveal>
                <h3>${typeof cert === 'string' ? cert : (cert.title || 'Certificate')}</h3>
                <p>${typeof cert === 'string' ? 'Credential issued for course completion.' : (cert.description || 'Credential issued for course completion.')}</p>
            </article>
        `).join('');
    }
    if (achievementsGrid) {
        achievementsGrid.innerHTML = achs.map(item => `
            <div class="achievement_card glass_card" data-reveal>
                <i class="ri-award-line"></i>
                <h3>${item.title || 'Achievement'}</h3>
                <p>${item.description || 'Updated from admin.'}</p>
            </div>
        `).join('');
    }

    if (safeData.contact) {
        if (contactPhoneText) contactPhoneText.textContent = safeData.contact.phone || contactPhoneText.textContent;
        if (contactEmailText) contactEmailText.textContent = safeData.contact.email || contactEmailText.textContent;
        if (contactLocationText) contactLocationText.textContent = safeData.contact.location || contactLocationText.textContent;
        if (profilesGrid) {
            const github = normalizeLink(safeData.contact.github || '');
            const linkedin = normalizeLink(safeData.contact.linkedin || '');
            const leetcode = normalizeLink(safeData.contact.leetcode || '');
            const hackerrank = normalizeLink(safeData.contact.hackerrank || '');
            profilesGrid.innerHTML = `
                <a href="${github}" class="profile_card glass_card" data-reveal>
                    <i class="ri-github-fill"></i>
                    <h3>GitHub</h3>
                    <p>${safeData.contact.github || 'github.com'}</p>
                </a>
                <a href="${linkedin}" class="profile_card glass_card" data-reveal>
                    <i class="ri-linkedin-box-fill"></i>
                    <h3>LinkedIn</h3>
                    <p>${safeData.contact.linkedin || 'linkedin.com'}</p>
                </a>
                <a href="${leetcode}" class="profile_card glass_card" data-reveal>
                    <i class="ri-code-s-slash-line"></i>
                    <h3>LeetCode</h3>
                    <p>${safeData.contact.leetcode || 'leetcode.com'}</p>
                </a>
                <a href="${hackerrank}" class="profile_card glass_card" data-reveal>
                    <i class="ri-shield-star-line"></i>
                    <h3>HackerRank</h3>
                    <p>${safeData.contact.hackerrank || 'hackerrank.com'}</p>
                </a>
            `;
        }
    }

    // Hero image fallback: ensure a valid image is shown; if it fails, use default fallback image
    try {
        const heroImgEl = document.getElementById('hero-image');
        const imgSrc = safeData.profile?.image || fallbackContent.profile.image;
        if (heroImgEl) {
            heroImgEl.src = imgSrc;
            heroImgEl.alt = safeData.profile?.name || 'Profile Image';
            heroImgEl.onerror = () => {
                heroImgEl.src = fallbackContent.profile.image;
            };
        }
    } catch (e) {}

    // ensure newly added elements (projects, certificates, achievements, profiles) get the reveal observer
    revealOnScroll();

    // If projects are still default or empty and user provided a GitHub username, try fetching repos
    try {
        const githubUrl = safeData.contact?.github || '';
        let username = '';
        if (githubUrl) {
            const m = githubUrl.match(/github.com\/(.+?)(\/|$)/i);
            if (m) username = m[1];
            else username = githubUrl;
        }
        if (username && (!safeData.projects || safeData.projects.length === 0 || (safeData.projects.length && safeData.projects[0].name === 'BookSky'))) {
            fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=6&sort=updated`)
                .then(r => r.ok ? r.json() : Promise.reject())
                .then(repos => {
                    const mapped = (repos || []).map(r => ({ name: r.name, description: r.description || '', tech: r.language || '', demo: r.homepage || '', github: r.html_url }));
                    if (mapped.length) {
                        safeData.projects = mapped;
                        const projectsGrid2 = document.getElementById('projects-grid');
                        if (projectsGrid2) {
                            projectsGrid2.innerHTML = mapped.map(project => `
                                <article class="project_card glass_card" data-reveal>
                                    <div class="project_image" style="background-color:#f3f4f6; display:flex; align-items:center; justify-content:center; min-height:160px;">
                                        <span style="color:#94a3b8">${project.name}</span>
                                    </div>
                                    <div class="project_info">
                                        <h3>${project.name}</h3>
                                        <p>${project.description}</p>
                                        <p class="project_tags">${project.tech || ''}</p>
                                        <div class="project_actions">
                                            <a href="${project.demo || '#'}" class="btn btn_outline">GitHub</a>
                                        </div>
                                    </div>
                                </article>
                            `).join('');
                            revealOnScroll();
                        }
                    }
                }).catch(() => {});
        }
    } catch (e) {}
}

init();
