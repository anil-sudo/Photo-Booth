const canvas = document.getElementById('main-canvas');
const ctx = canvas.getContext('2d');
const zoomSlider = document.getElementById('zoom-slider');

let frameImage = new Image();
let userImage = new Image();
let frameLoaded = false;
let userImageLoaded = false;

// User image state
let photoX = 0;
let photoY = 0;
let photoScale = 1;
let initialPhotoScale = 1;

// Dragging state
let isDragging = false;
let startX = 0;
let startY = 0;

// Dimensions mapping
const dimensions = {
    'instagram': { 'post': [1080, 1080], 'story': [1080, 1920] },
    'facebook': { 'post': [1080, 1080] },
    'tiktok': { 'story': [1080, 1920] }
};

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const platform = urlParams.get('p') || 'instagram';
    const type = urlParams.get('t') || 'story';

    // Get config from config.js
    const config = FRAME_CONFIG[platform]?.[type];
    if (config) {
        canvas.width = config.width;
        canvas.height = config.height;
    } else {
        canvas.width = 1080;
        canvas.height = 1080;
    }

    // Load Initial Frame
    const firstFrame = config?.frames[0]?.file || 'frame1.png';
    const framePath = `assets/frames/${platform}/${type}/${firstFrame}`;
    window.setFrame(framePath);
});

// Switch Frame
window.setFrame = (path) => {
    window.setLoading(true);
    frameLoaded = false;
    frameImage = new Image();
    frameImage.onload = () => {
        // If the frame has a white background (AI generated), process it to be transparent
        processFrameTransparency();
        frameLoaded = true;
        render();
        window.setLoading(false);
    };
    frameImage.onerror = () => {
        console.error("Failed to load frame:", path);
        window.setLoading(false);
    };
    frameImage.src = path;
};

// Process Frame: Convert white to transparent
function processFrameTransparency() {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = frameImage.width;
    tempCanvas.height = frameImage.height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(frameImage, 0, 0);

    const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
    const data = imageData.data;

    // Iterate through pixels and make "near-white" transparent
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const threshold = 240; // Adjustable threshold for white

        if (r > threshold && g > threshold && b > threshold) {
            data[i + 3] = 0; // Alpha
        }
    }

    tempCtx.putImageData(imageData, 0, 0);
    // Replace frameImage with processed one
    frameImage = new Image();
    frameImage.onload = () => {
        frameLoaded = true;
        render();
    };
    frameImage.src = tempCanvas.toDataURL();
}

// Handler for when a photo is captured or uploaded
window.setUserImage = (dataUrl) => {
    window.setLoading(true);
    userImage = new Image();
    userImage.onload = () => {
        userImageLoaded = true;
        
        // Reset state to center & fit-width
        const scaleW = canvas.width / userImage.width;
        const scaleH = canvas.height / userImage.height;
        initialPhotoScale = Math.max(scaleW, scaleH);
        photoScale = 1; // Relative to initial
        photoX = (canvas.width - userImage.width * initialPhotoScale) / 2;
        photoY = (canvas.height - userImage.height * initialPhotoScale) / 2;
        
        zoomSlider.value = 1;
        window.setLoading(false);
        render();
    };
    userImage.src = dataUrl;
};

// Zoom functionality
function updateZoom(newScale) {
    photoScale = Math.max(0.1, Math.min(5, newScale));
    zoomSlider.value = photoScale;
    render();
}

// Zoom via buttons
document.getElementById('zoom-in-btn').addEventListener('click', () => updateZoom(photoScale + 0.1));
document.getElementById('zoom-out-btn').addEventListener('click', () => updateZoom(photoScale - 0.1));

// Zoom handler (Slider)
zoomSlider.addEventListener('input', (e) => {
    photoScale = parseFloat(e.target.value);
    render();
});

// Zoom via Wheel
canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    updateZoom(photoScale + delta);
}, { passive: false });

// Nudge functionality
function nudge(dx, dy) {
    photoX += dx;
    photoY += dy;
    render();
}

document.getElementById('nudge-up').addEventListener('click', () => nudge(0, -10));
document.getElementById('nudge-down').addEventListener('click', () => nudge(0, 10));
document.getElementById('nudge-left').addEventListener('click', () => nudge(-10, 0));
document.getElementById('nudge-right').addEventListener('click', () => nudge(10, 0));
document.getElementById('nudge-reset').addEventListener('click', () => {
    if (!userImageLoaded) return;
    photoScale = 1;
    zoomSlider.value = 1;
    photoX = (canvas.width - userImage.width * initialPhotoScale) / 2;
    photoY = (canvas.height - userImage.height * initialPhotoScale) / 2;
    render();
});

// Drag handlers
canvas.addEventListener('pointerdown', (e) => {
    if (!userImageLoaded) return;
    isDragging = true;
    startX = e.clientX - photoX;
    startY = e.clientY - photoY;
    canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    photoX = e.clientX - startX;
    photoY = e.clientY - startY;
    render();
});

canvas.addEventListener('pointerup', () => {
    isDragging = false;
});

// Rendering Loop
function render() {
    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw User Image
    if (userImageLoaded) {
        const drawW = userImage.width * initialPhotoScale * photoScale;
        const drawH = userImage.height * initialPhotoScale * photoScale;
        
        // Adjust center offset when zooming
        ctx.drawImage(userImage, photoX, photoY, drawH > 0 ? drawW : 1, drawH > 0 ? drawH : 1);
    } else {
        // Placeholder background
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#333';
        ctx.font = '30px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('Upload or Capture a Photo', canvas.width/2, canvas.height/2);
    }

    // Draw Frame
    if (frameLoaded) {
        ctx.drawImage(frameImage, 0, 0, canvas.width, canvas.height);
    }
}

// Download handler
document.getElementById('download-btn').addEventListener('click', () => {
    if (!userImageLoaded) {
        alert("Please upload or capture a photo first!");
        return;
    }
    
    window.setLoading(true);
    
    // Small delay to show spinner
    setTimeout(() => {
        const link = document.createElement('a');
        const platform = new URLSearchParams(window.location.search).get('p') || 'photo';
        link.download = `photobooth-${platform}-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();
        window.setLoading(false);
    }, 500);
});
