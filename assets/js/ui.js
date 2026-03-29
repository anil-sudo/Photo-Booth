document.addEventListener('DOMContentLoaded', () => {
    // Parse URL params
    const urlParams = new URLSearchParams(window.location.search);
    const platform = urlParams.get('p') || 'instagram';
    const type = urlParams.get('t') || 'story';

    // Update UI elements
    const platformNameDisp = document.getElementById('platform-name');
    const typeNameDisp = document.getElementById('type-name');

    if (platformNameDisp) platformNameDisp.innerText = platform.charAt(0).toUpperCase() + platform.slice(1);
    if (typeNameDisp) typeNameDisp.innerText = type.charAt(0).toUpperCase() + type.slice(1);

    // Navigation
    const backBtn = document.getElementById('back-home-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // Modal Toggles (Camera)
    window.toggleCameraModal = (show) => {
        const modal = document.getElementById('camera-overlay');
        if (modal) {
            modal.classList.toggle('active', show);
        }
    };

    const closeCamBtn = document.getElementById('close-camera-btn');
    if (closeCamBtn) {
        closeCamBtn.addEventListener('click', () => {
             window.stopCamera(); // Defined in camera.js
             window.toggleCameraModal(false);
        });
    }

    const openCamBtn = document.getElementById('open-camera-btn');
    if (openCamBtn) {
        openCamBtn.addEventListener('click', () => {
             window.startCamera(); // Defined in camera.js
             window.toggleCameraModal(true);
        });
    }

    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => {
            fileInput.click();
        });
    }

    // Loading overlay
    window.setLoading = (isLoading) => {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.toggle('active', isLoading);
        }
    };

    // Populate Frame Gallery
    const populateFrameGallery = async (platform, type) => {
        const gallery = document.getElementById('frame-gallery');
        if (!gallery) return;

        gallery.innerHTML = '';
        
        const config = FRAME_CONFIG[platform]?.[type];
        if (!config || !config.frames) return;
        
        config.frames.forEach((frame, index) => {
            const framePath = `assets/frames/${platform}/${type}/${frame.file}`;
            
            // Thumbnail
            const item = document.createElement('div');
            item.className = 'frame-item' + (index === 0 ? ' active' : '');
            item.title = frame.name;
            
            const img = new Image();
            img.src = framePath;
            
            img.onload = () => {
                item.appendChild(img);
                gallery.appendChild(item);
                
                item.addEventListener('click', () => {
                    document.querySelectorAll('.frame-item').forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                    if (window.setFrame) window.setFrame(framePath);
                });
            };

            img.onerror = () => {
                console.warn(`Template missing: ${framePath}`);
                item.remove();
            };
        });
    };

    // Initial population
    populateFrameGallery(platform, type);
});
