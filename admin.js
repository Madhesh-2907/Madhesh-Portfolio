const STORAGE_KEY = 'portfolioAdminData';
const defaults = {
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

const form = document.getElementById('admin-form');
const saveStatus = document.getElementById('save-status');
const uploadBtn = document.getElementById('upload-btn');
const uploadStatus = document.getElementById('upload-status');
const fileInput = document.getElementById('file-upload');
const importGithubBtn = document.getElementById('import-github');
const githubUsernameInput = document.getElementById('github-username');

function setStatus(message, isError = false) {
  saveStatus.textContent = message;
  saveStatus.style.color = isError ? '#fda4af' : '#c4b5fd';
}

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaults;
  try {
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

// Helper Creators for dynamic list nodes
function createEducationRow(data = { period: '', title: '', institution: '' }) {
  const div = document.createElement('div');
  div.className = 'item-card education-item';
  div.innerHTML = `
    <button class="remove-btn" type="button">Remove</button>
    <div class="two-col">
      <div class="field">
        <label>Period / Academic Grade Indicator</label>
        <input class="edu-period" value="${data.period || ''}" placeholder="e.g. 2024 - 2028 or 87%" />
      </div>
      <div class="field">
        <label>Degree / Class Title</label>
        <input class="edu-title" value="${data.title || ''}" placeholder="e.g. B.E. Computer Science & Engineering" />
      </div>
    </div>
    <div class="field">
      <label>Institution Name / School Location Details</label>
      <input class="edu-institution" value="${data.institution || ''}" placeholder="e.g. Bannari Amman Institute of Technology..." />
    </div>
  `;
  div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
  return div;
}

function createSkillCategoryRow(data = { category: '', description: '', items: [] }) {
  const div = document.createElement('div');
  div.className = 'item-card skill-category-item';
  
  const itemsStr = (data.items || []).map(i => `${i.name}:${i.progress}`).join(', ');
  div.innerHTML = `
    <button class="remove-btn" type="button">Remove</button>
    <div class="field">
      <label>Technical Category</label>
      <input class="skill-cat-title" value="${data.category || ''}" placeholder="e.g. Frontend Development" />
    </div>
    <div class="field">
      <label>Category Description</label>
      <input class="skill-cat-desc" value="${data.description || ''}" placeholder="e.g. Building responsive UI..." />
    </div>
    <div class="field">
      <label>Skills Details & Percentages (Format: SkillName:Progress, separate with commas)</label>
      <textarea class="skill-cat-items" placeholder="HTML:95, CSS:90, JavaScript:85">${itemsStr}</textarea>
    </div>
  `;
  div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
  return div;
}

function createProjectRow(data = { name: '', tech: '', description: '', demo: '', github: '' }) {
  const div = document.createElement('div');
  div.className = 'item-card project-item';
  div.innerHTML = `
    <button class="remove-btn" type="button">Remove</button>
    <div class="two-col">
      <div class="field">
        <label>Project Name</label>
        <input class="proj-name" value="${data.name || ''}" />
      </div>
      <div class="field">
        <label>Tech Stack Tags (separate with commas)</label>
        <input class="proj-tech" value="${data.tech || ''}" placeholder="HTML, CSS, JS" />
      </div>
    </div>
    <div class="field">
      <label>Project Description Summary</label>
      <textarea class="proj-desc">${data.description || ''}</textarea>
    </div>
    <div class="two-col">
      <div class="field">
        <label>Primary Repository URL (Renamed to GitHub Button Link)</label>
        <input class="proj-demo" value="${data.demo || ''}" placeholder="e.g. https://github.com/..." />
      </div>
      <div class="field">
        <label>Secondary / Alternative Link Reference</label>
        <input class="proj-github" value="${data.github || ''}" placeholder="e.g. demo URL or page reference link" />
      </div>
    </div>
  `;
  div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
  return div;
}

function createCertificateRow(data = { title: '', description: '' }) {
  const div = document.createElement('div');
  div.className = 'item-card certificate-item';
  
  const title = typeof data === 'string' ? data : (data.title || '');
  const desc = typeof data === 'string' ? 'Credential issued for course completion.' : (data.description || 'Credential issued for course completion.');
  
  div.innerHTML = `
    <button class="remove-btn" type="button">Remove</button>
    <div class="field">
      <label>Certificate / Course Name</label>
      <input class="cert-title" value="${title}" />
    </div>
    <div class="field">
      <label>Certification Issuer Details & Description</label>
      <textarea class="cert-desc">${desc}</textarea>
    </div>
  `;
  div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
  return div;
}

function createAchievementRow(data = { title: '', description: '' }) {
  const div = document.createElement('div');
  div.className = 'item-card achievement-item';
  div.innerHTML = `
    <button class="remove-btn" type="button">Remove</button>
    <div class="field">
      <label>Honors / Award / Activity Title</label>
      <input class="ach-title" value="${data.title || ''}" />
    </div>
    <div class="field">
      <label>Activity Focus & Highlights</label>
      <textarea class="ach-desc">${data.description || ''}</textarea>
    </div>
  `;
  div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
  return div;
}

// Populate UI form inputs
function populateForm(data) {
  const profile = data.profile || defaults.profile;
  document.getElementById('name').value = profile.name || '';
  document.getElementById('subtitle').value = profile.subtitle || '';
  document.getElementById('role').value = profile.role || '';
  document.getElementById('about').value = profile.about || '';
  document.getElementById('description').value = profile.description || '';
  document.getElementById('image').value = profile.image || '';
  
  const activeRoles = profile.roles || defaults.profile.roles || [];
  document.getElementById('roles').value = activeRoles.join(', ');

  // Skills bullet tags for About Section
  let skillTags = [];
  if (Array.isArray(data.skills)) {
    if (data.skills.length && typeof data.skills[0] === 'string') {
      skillTags = data.skills;
    } else {
      skillTags = data.skills.flatMap(cat => cat.items ? cat.items.map(i => i.name) : []);
    }
  } else {
    skillTags = defaults.skills.flatMap(cat => cat.items ? cat.items.map(i => i.name) : []);
  }
  document.getElementById('skills-tags').value = skillTags.join(', ');

  // Dynamic Lists containers
  const eduContainer = document.getElementById('education-list');
  eduContainer.innerHTML = '';
  const educations = data.education || defaults.education || [];
  educations.forEach(edu => eduContainer.appendChild(createEducationRow(edu)));

  const skillsContainer = document.getElementById('skills-list');
  skillsContainer.innerHTML = '';
  const skillsConfig = Array.isArray(data.skills) && data.skills.length && typeof data.skills[0] !== 'string'
    ? data.skills
    : defaults.skills;
  skillsConfig.forEach(cat => skillsContainer.appendChild(createSkillCategoryRow(cat)));

  const projContainer = document.getElementById('projects-list');
  projContainer.innerHTML = '';
  const projects = data.projects || defaults.projects || [];
  projects.forEach(proj => projContainer.appendChild(createProjectRow(proj)));

  const certContainer = document.getElementById('certificates-list');
  certContainer.innerHTML = '';
  const certificates = data.certificates || defaults.certificates || [];
  certificates.forEach(cert => certContainer.appendChild(createCertificateRow(cert)));

  const achContainer = document.getElementById('achievements-list');
  achContainer.innerHTML = '';
  const achievements = data.achievements || defaults.achievements || [];
  achievements.forEach(ach => achContainer.appendChild(createAchievementRow(ach)));

  // Contact links
  const contact = data.contact || defaults.contact;
  document.getElementById('phone').value = contact.phone || '';
  document.getElementById('email').value = contact.email || '';
  document.getElementById('location').value = contact.location || '';
  document.getElementById('github').value = contact.github || '';
  document.getElementById('linkedin').value = contact.linkedin || '';
  document.getElementById('leetcode').value = contact.leetcode || '';
  document.getElementById('hackerrank').value = contact.hackerrank || '';
}

// Compile state object
function collectData() {
  const profileRoles = document.getElementById('roles').value.split(',').map(r => r.trim()).filter(Boolean);
  
  // Education List
  const education = [];
  document.querySelectorAll('.education-item').forEach(el => {
    education.push({
      period: el.querySelector('.edu-period').value.trim(),
      title: el.querySelector('.edu-title').value.trim(),
      institution: el.querySelector('.edu-institution').value.trim()
    });
  });

  // Skills Categories
  const skills = [];
  document.querySelectorAll('.skill-category-item').forEach(el => {
    const rawItems = el.querySelector('.skill-cat-items').value.split(',').map(i => i.trim()).filter(Boolean);
    const items = rawItems.map(item => {
      const parts = item.split(':');
      const name = parts[0] ? parts[0].trim() : '';
      const progress = parts[1] ? parseInt(parts[1].trim(), 10) || 0 : 0;
      return { name, progress };
    }).filter(i => i.name);
    
    skills.push({
      category: el.querySelector('.skill-cat-title').value.trim(),
      description: el.querySelector('.skill-cat-desc').value.trim(),
      items: items
    });
  });

  // Projects List
  const projects = [];
  document.querySelectorAll('.project-item').forEach(el => {
    projects.push({
      name: el.querySelector('.proj-name').value.trim(),
      tech: el.querySelector('.proj-tech').value.trim(),
      description: el.querySelector('.proj-desc').value.trim(),
      demo: el.querySelector('.proj-demo').value.trim(),
      github: el.querySelector('.proj-github').value.trim()
    });
  });

  // Certificates List
  const certificates = [];
  document.querySelectorAll('.certificate-item').forEach(el => {
    certificates.push({
      title: el.querySelector('.cert-title').value.trim(),
      description: el.querySelector('.cert-desc').value.trim()
    });
  });

  // Achievements List
  const achievements = [];
  document.querySelectorAll('.achievement-item').forEach(el => {
    achievements.push({
      title: el.querySelector('.ach-title').value.trim(),
      description: el.querySelector('.ach-desc').value.trim()
    });
  });

  return {
    profile: {
      name: document.getElementById('name').value.trim(),
      subtitle: document.getElementById('subtitle').value.trim(),
      role: document.getElementById('role').value.trim(),
      about: document.getElementById('about').value.trim(),
      description: document.getElementById('description').value.trim(),
      image: document.getElementById('image').value.trim(),
      resume: 'assets/resume.pdf',
      roles: profileRoles
    },
    education,
    skills: skills.length ? skills : document.getElementById('skills-tags').value.split(',').map(s => s.trim()).filter(Boolean),
    projects,
    certificates,
    achievements,
    contact: {
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      location: document.getElementById('location').value.trim(),
      github: document.getElementById('github').value.trim(),
      linkedin: document.getElementById('linkedin').value.trim(),
      leetcode: document.getElementById('leetcode').value.trim(),
      hackerrank: document.getElementById('hackerrank').value.trim()
    }
  };
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  localStorage.setItem('portfolioPreviewData', JSON.stringify(data));
  window.dispatchEvent(new Event('storage'));
  setStatus('Saved successfully! Open the portfolio to view it.');
}

// Row Adders listeners
document.getElementById('add-education-btn').addEventListener('click', () => {
  document.getElementById('education-list').appendChild(createEducationRow());
});
document.getElementById('add-skill-category-btn').addEventListener('click', () => {
  document.getElementById('skills-list').appendChild(createSkillCategoryRow());
});
document.getElementById('add-project-btn').addEventListener('click', () => {
  document.getElementById('projects-list').appendChild(createProjectRow());
});
document.getElementById('add-certificate-btn').addEventListener('click', () => {
  document.getElementById('certificates-list').appendChild(createCertificateRow());
});
document.getElementById('add-achievement-btn').addEventListener('click', () => {
  document.getElementById('achievements-list').appendChild(createAchievementRow());
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = collectData();
  saveData(data);
});

// JSON Export Controller
document.getElementById('export-btn').addEventListener('click', () => {
  const data = collectData();
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'portfolio-data.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  setStatus('Exported configuration successfully! Paste this downloaded file in your project folder.');
});

document.getElementById('reset-btn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem('portfolioPreviewData');
  populateForm(defaults);
  setStatus('Reset to default configurations.');
});

uploadBtn.addEventListener('click', async () => {
  const file = fileInput.files[0];
  const token = document.getElementById('uploadthing-token').value.trim();
  const uploadUrl = document.getElementById('uploadthing-url').value.trim();
  if (!file) {
    uploadStatus.textContent = 'Choose an image first.';
    return;
  }
  if (!token) {
    uploadStatus.textContent = 'Paste your UploadThing token first.';
    return;
  }
  uploadStatus.textContent = 'Uploading...';
  const formData = new FormData();
  formData.append('file', file);
  try {
    const response = await fetch(`${uploadUrl}/api/upload`, {
      method: 'POST',
      headers: { 'Authorization': token },
      body: formData
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || 'Upload failed');
    const url = result.fileUrl || result.url || result.files?.[0]?.url || '';
    if (url) {
      document.getElementById('image').value = url;
      uploadStatus.textContent = 'Upload complete. Image URL copied to the field.';
    } else {
      uploadStatus.textContent = 'Upload succeeded, but no URL was returned.';
    }
  } catch (error) {
    uploadStatus.textContent = `Upload failed: ${error.message}`;
  }
});

async function fetchGithubRepos(username) {
  if (!username) return [];
  try {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=12&sort=updated`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('GitHub fetch failed');
    const repos = await res.json();
    return repos.map(r => ({
      name: r.name,
      description: r.description || '',
      tech: r.language || '',
      demo: r.homepage || r.html_url || '',
      github: r.html_url || ''
    }));
  } catch (e) {
    console.warn('GitHub import error', e);
    return [];
  }
}

importGithubBtn?.addEventListener('click', async () => {
  const username = githubUsernameInput.value.trim();
  if (!username) {
    setStatus('Enter a GitHub username to import.');
    return;
  }
  setStatus('Importing repositories from GitHub...');
  const repos = await fetchGithubRepos(username);
  if (!repos.length) {
    setStatus('No repositories found or import failed.', true);
    return;
  }
  
  // Clear projects list container and populate all fetched items dynamically!
  const projContainer = document.getElementById('projects-list');
  projContainer.innerHTML = '';
  repos.forEach(repo => {
    projContainer.appendChild(createProjectRow({
      name: repo.name,
      tech: repo.tech,
      description: repo.description,
      demo: repo.demo,
      github: repo.github
    }));
  });

  const githubField = document.getElementById('github');
  if (githubField) {
    githubField.value = `https://github.com/${username}`;
  }
  
  setStatus(`Successfully imported and loaded ${repos.length} repositories. Click "Save Changes" to save them.`);
});

populateForm(loadData());
