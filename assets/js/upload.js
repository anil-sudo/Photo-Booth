document.getElementById('file-input').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            // Send DataURL to canvas.js
            if (window.setUserImage) {
                window.setUserImage(e.target.result);
            }
        };
        reader.readAsDataURL(file);
    }
});
