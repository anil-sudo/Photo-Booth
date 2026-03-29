let stream = null;

window.startCamera = async () => {
    const video = document.getElementById('video-preview');
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'user',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        });
        video.srcObject = stream;
        video.play();
    } catch (err) {
        console.error("Error accessing camera: ", err);
        alert("Unable to access camera. Please ensure permissions are granted.");
        window.toggleCameraModal(false);
    }
};

window.stopCamera = () => {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
};

document.getElementById('capture-btn').addEventListener('click', () => {
    const video = document.getElementById('video-preview');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Send to canvas.js
    if (window.setUserImage) {
        window.setUserImage(canvas.toDataURL('image/png'));
    }

    // Close camera
    window.stopCamera();
    window.toggleCameraModal(false);
});
