window.changeTemplate = function () {
    const paper = document.getElementById('resume-document');
    const select = document.getElementById('template-select');
    paper.className = 'paper ' + select.value;
};

window.addEducation = function () {
    const container = document.getElementById('education-container');
    const template = `
        <div class="education-block">
            <div class="form-group">
                <label>College / School Name *</label>
                <input type="text" class="edu-college" required placeholder="University of Technology">
            </div>
            <div class="form-group">
                <label>Degree / Course *</label>
                <input type="text" class="edu-degree" required placeholder="B.S. in Computer Science">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Year / Expected *</label>
                    <input type="text" class="edu-year" required placeholder="2024">
                </div>
                <div class="form-group">
                    <label>CGPA / Percentage</label>
                    <input type="text" class="edu-cgpa" placeholder="3.8 / 95%">
                </div>
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', template);
};

window.generateResume = function () {
    const form = document.getElementById('resume-form');

    // Check HTML5 validity
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Hide placeholder, show resume content
    document.getElementById('placeholder-message').classList.add('hidden');
    document.getElementById('resume-content').classList.remove('hidden');

    // Enable Download Button
    document.getElementById('downloadBtn').removeAttribute('disabled');

    // 1. Personal Info
    document.getElementById('out-name').textContent = document.getElementById('fullName').value;
    document.getElementById('out-phone').textContent = document.getElementById('phone').value;
    document.getElementById('out-email').textContent = document.getElementById('email').value;
    document.getElementById('out-summary').textContent = document.getElementById('summary').value;

    const linkedin = document.getElementById('linkedin').value;
    const linkedinEl = document.getElementById('out-linkedin');
    const linkedinSep = document.getElementById('out-linkedin-separator');
    if (linkedin) {
        linkedinEl.href = linkedin;
        // Format the name as requested: FirstName - LinkedIn
        const fullName = document.getElementById('fullName').value;
        const firstName = fullName.split(' ')[0] || 'User';
        linkedinEl.textContent = `${firstName} - LinkedIn`;
        linkedinEl.style.display = 'inline';
        linkedinSep.style.display = 'inline';
    } else {
        linkedinEl.style.display = 'none';
        linkedinSep.style.display = 'none';
    }

    const address = document.getElementById('address').value;
    const addressEl = document.getElementById('out-address');
    const addressSep = document.getElementById('out-address-separator');
    if (address) {
        addressEl.textContent = address;
        addressEl.style.display = 'inline';
        addressSep.style.display = 'inline';
    } else {
        addressEl.style.display = 'none';
        addressSep.style.display = 'none';
    }

    // 2. Education (Dynamic Array)
    const outEducationContainer = document.getElementById('out-education-container');
    outEducationContainer.innerHTML = ''; // Clear previous
    const eduBlocks = document.querySelectorAll('.education-block');
    let hasEducation = false;

    eduBlocks.forEach(block => {
        const college = block.querySelector('.edu-college').value;
        const degree = block.querySelector('.edu-degree').value;
        const year = block.querySelector('.edu-year').value;
        const cgpa = block.querySelector('.edu-cgpa').value;

        if (college) {
            hasEducation = true;
            const eduHtml = `
                <div class="entry">
                    <div class="entry-header">
                        <strong class="entry-title">${college}</strong>
                        <span class="entry-date">${year}</span>
                    </div>
                    <div class="entry-subheader">
                        <span>${degree}</span>
                        <span class="cgpa-text">${cgpa ? `CGPA/Percentage: ${cgpa}` : ''}</span>
                    </div>
                </div>
            `;
            outEducationContainer.insertAdjacentHTML('beforeend', eduHtml);
        }
    });

    const sectionEducation = document.getElementById('section-education');
    if (hasEducation) {
        sectionEducation.style.display = 'block';
    } else {
        sectionEducation.style.display = 'none';
    }

    // 3. Skills
    document.getElementById('out-techSkills').textContent = document.getElementById('techSkills').value;

    const softSkills = document.getElementById('softSkills').value;
    const softSkillsGroup = document.getElementById('group-softSkills');
    if (softSkills) {
        document.getElementById('out-softSkills').textContent = softSkills;
        softSkillsGroup.style.display = 'block';
    } else {
        softSkillsGroup.style.display = 'none';
    }

    // Helper function to render text to bullet list
    const renderBullets = (text, ulElement) => {
        ulElement.innerHTML = '';
        if (!text) return;
        const lines = text.split('\n').filter(line => line.trim() !== '');
        lines.forEach(line => {
            const li = document.createElement('li');
            li.textContent = line.replace(/^[-•*]\s*/, '').trim();
            ulElement.appendChild(li);
        });
    };

    // 4. Projects
    const projTitle = document.getElementById('projTitle').value;
    const sectionProj = document.getElementById('section-projects');
    if (projTitle) {
        sectionProj.style.display = 'block';
        document.getElementById('out-projTitle').textContent = projTitle;
        document.getElementById('out-projTech').textContent = document.getElementById('projTech').value;
        renderBullets(document.getElementById('projDesc').value, document.getElementById('out-projDesc'));
    } else {
        sectionProj.style.display = 'none';
    }

    // 5. Experience
    const expCompany = document.getElementById('expCompany').value;
    const sectionExp = document.getElementById('section-experience');
    if (expCompany) {
        sectionExp.style.display = 'block';
        document.getElementById('out-expRole').textContent = document.getElementById('expRole').value;
        document.getElementById('out-expDuration').textContent = document.getElementById('expDuration').value;
        document.getElementById('out-expCompany').textContent = expCompany;
        renderBullets(document.getElementById('expDesc').value, document.getElementById('out-expDesc'));
    } else {
        sectionExp.style.display = 'none';
    }

    // 6. Certifications
    const certName = document.getElementById('certName').value;
    const sectionCert = document.getElementById('section-certifications');
    if (certName) {
        sectionCert.style.display = 'block';
        document.getElementById('out-certName').textContent = certName;
        document.getElementById('out-certPlatform').textContent = document.getElementById('certPlatform').value || '';
    } else {
        sectionCert.style.display = 'none';
    }

    // 7. Achievements
    const achievements = document.getElementById('achievements').value;
    const sectionAch = document.getElementById('section-achievements');
    if (achievements) {
        sectionAch.style.display = 'block';
        renderBullets(achievements, document.getElementById('out-achievements'));
    } else {
        sectionAch.style.display = 'none';
    }
};
