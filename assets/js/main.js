document.addEventListener('DOMContentLoaded', () => {
    const platformCards = document.querySelectorAll('[data-platform]');
    const typeGrid = document.getElementById('type-grid');
    const startEditingBtn = document.getElementById('start-editing');
    const backBtn = document.getElementById('back-to-platforms');
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');

    let selectedPlatform = null;
    let selectedType = null;

    const platformTypes = {
        instagram: ['Post', 'Story'],
        facebook: ['Post', 'Story'],
        tiktok: ['Post', 'Story']
    };

    platformCards.forEach(card => {
        card.addEventListener('click', () => {
            selectedPlatform = card.getAttribute('data-platform');
            
            // Highlight selection
            platformCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            // Populate Step 2
            populateTypes(selectedPlatform);

            // Switch steps
            step1.classList.remove('active');
            step2.classList.add('active');
        });
    });

    backBtn.addEventListener('click', () => {
        step2.classList.remove('active');
        step1.classList.add('active');
        selectedPlatform = null;
        selectedType = null;
        startEditingBtn.disabled = true;
    });

    function populateTypes(platform) {
        typeGrid.innerHTML = '';
        const types = platformTypes[platform];

        types.forEach(type => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.type = type.toLowerCase();
            
            const iconClass = type === 'Story' ? 'fa-bolt' : 'fa-square';
            card.innerHTML = `
                <i class="fas ${iconClass}"></i>
                <span>${type}</span>
            `;

            card.addEventListener('click', () => {
                selectedType = type.toLowerCase();
                
                // Highlight selection
                const typeCards = typeGrid.querySelectorAll('.card');
                typeCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');

                startEditingBtn.disabled = false;
            });

            typeGrid.appendChild(card);
        });
    }

    startEditingBtn.addEventListener('click', () => {
        if (selectedPlatform && selectedType) {
            window.location.href = `editor.html?p=${selectedPlatform}&t=${selectedType}`;
        }
    });
});
