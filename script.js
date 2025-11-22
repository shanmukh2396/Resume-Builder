// Function to add new education entry
function addEducation() {
    const container = document.getElementById('education-container');
    const entry = document.createElement('div');
    entry.className = 'education-entry';
    entry.innerHTML = `
        <input type="text" placeholder="Degree">
        <input type="text" placeholder="Institution">
        <input type="text" placeholder="Year">
        <button class="remove-btn" onclick="removeEducation(this)">Remove</button>
    `;
    container.appendChild(entry);
}

// Function to remove education entry
function removeEducation(button) {
    button.parentElement.remove();
}

// Function to add new experience entry
function addExperience() {
    const container = document.getElementById('experience-container');
    const entry = document.createElement('div');
    entry.className = 'experience-entry';
    entry.innerHTML = `
        <input type="text" placeholder="Company">
        <input type="text" placeholder="Position">
        <input type="text" placeholder="Duration">
        <textarea placeholder="Description"></textarea>
        <button class="remove-btn" onclick="removeExperience(this)">Remove</button>
    `;
    container.appendChild(entry);
}

// Function to remove experience entry
function removeExperience(button) {
    button.parentElement.remove();
}

// Function to add skills
function addSkill() {
    const skillInput = document.getElementById('skill-input');
    const skillsList = document.getElementById('skills-list');
    
    if (skillInput.value.trim()) {
        const skillTag = document.createElement('div');
        skillTag.className = 'skill-tag';
        skillTag.innerHTML = `
            ${skillInput.value}
            <button onclick="this.parentElement.remove()">×</button>
        `;
        skillsList.appendChild(skillTag);
        skillInput.value = '';
    }
}

// Function to generate resume preview
function generateResume() {
    const previewContent = document.getElementById('preview-content');
    const resumePreview = document.getElementById('resume-preview');
    
    // Get personal information
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;

    // Generate HTML for preview
    let html = `
        <div class="preview-section">
            <h1>${name}</h1>
            <p>${email} | ${phone}</p>
            <p>${address}</p>
        </div>

        <div class="preview-section">
            <h2>Education</h2>
    `;

    // Add education entries
    const educationEntries = document.querySelectorAll('.education-entry');
    educationEntries.forEach(entry => {
        const inputs = entry.querySelectorAll('input');
        html += `
            <div class="preview-item">
                <h3>${inputs[0].value}</h3>
                <p>${inputs[1].value}</p>
                <p>${inputs[2].value}</p>
            </div>
        `;
    });

    html += `
        </div>
        <div class="preview-section">
            <h2>Experience</h2>
    `;

    // Add experience entries
    const experienceEntries = document.querySelectorAll('.experience-entry');
    experienceEntries.forEach(entry => {
        const inputs = entry.querySelectorAll('input');
        const description = entry.querySelector('textarea').value;
        html += `
            <div class="preview-item">
                <h3>${inputs[0].value}</h3>
                <p><strong>${inputs[1].value}</strong> - ${inputs[2].value}</p>
                <p>${description}</p>
            </div>
        `;
    });

    html += `
        </div>
        <div class="preview-section">
            <h2>Skills</h2>
            <div class="preview-skills">
    `;

    // Add skills
    const skills = document.querySelectorAll('.skill-tag');
    skills.forEach(skill => {
        html += `<span class="preview-skill">${skill.textContent.replace('×', '')}</span>`;
    });

    html += `
            </div>
        </div>
    `;

    previewContent.innerHTML = html;
    resumePreview.classList.remove('hidden');
    document.querySelector('.form-container').classList.add('hidden');
}

// Function to edit resume
function editResume() {
    document.getElementById('resume-preview').classList.add('hidden');
    document.querySelector('.form-container').classList.remove('hidden');
}

// Function to print resume
function printResume() {
    window.print();
}