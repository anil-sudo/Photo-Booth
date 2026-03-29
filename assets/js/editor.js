/**
 * editor.js — Main editor orchestrator
 * Initializes all modules and wires them together.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ─── Apply URL/session filters to gallery ──────────────────────────────────
  applyURLFilters();

  // ─── Initialize Frame Gallery ──────────────────────────────────────────────
  initFrameGallery();

  // ─── Initialize Canvas Engine ─────────────────────────────────────────────
  CanvasEngine.init();

  // ─── Initialize Camera ────────────────────────────────────────────────────
  if (Camera.isSupported()) {
    Camera.init(onPhotoCaptured);
  } else {
    const cameraBtn = document.getElementById('btn-camera');
    if (cameraBtn) {
      cameraBtn.disabled = true;
      cameraBtn.title = 'Camera not supported in this browser';
      cameraBtn.style.opacity = '0.4';
    }
  }

  // ─── Initialize Uploader ──────────────────────────────────────────────────
  Uploader.init(onImageLoaded);

  // ─── Panel Collapse Toggles ────────────────────────────────────────────────
  initPanelToggles();

  // ─── Auto-select first frame matching URL params ───────────────────────────
  autoSelectFrame();

  // ─── Keyboard Shortcuts ───────────────────────────────────────────────────
  initKeyboardShortcuts();

  // ─── Animate in ───────────────────────────────────────────────────────────
  document.body.classList.add('editor-ready');
});

// ─── Callbacks ────────────────────────────────────────────────────────────────

function onPhotoCaptured(img) {
  CanvasEngine.onImageLoaded(img);
  setStep(2);
}

function onImageLoaded(img) {
  CanvasEngine.onImageLoaded(img);
}

// ─── Auto-select Frame ────────────────────────────────────────────────────────

function autoSelectFrame() {
  // Small delay to let gallery render
  setTimeout(() => {
    const params   = new URLSearchParams(window.location.search);
    const platform = params.get('platform') || sessionStorage.getItem('fs_platform');
    const type     = params.get('type')     || sessionStorage.getItem('fs_type');

    if (!platform) return;

    // Find first matching frame thumb
    const thumbs = document.querySelectorAll('.frame-thumb');
    for (const thumb of thumbs) {
      const frameId = thumb.dataset.frameId;
      // Check if frame matches platform + type
      if (frameId && frameId.startsWith(platform.slice(0,2))) {
        thumb.click();
        thumb.scrollIntoView({ behavior: 'smooth', block: 'center' });
        break;
      }
    }
  }, 200);
}

// ─── Panel Toggles ────────────────────────────────────────────────────────────

function initPanelToggles() {
  const toggleFrames = document.getElementById('toggle-frames');
  const toggleAdjust = document.getElementById('toggle-adjust');
  const panelFrames  = document.getElementById('panel-frames');
  const panelAdjust  = document.getElementById('panel-adjust');
  const layout       = document.querySelector('.editor-layout');

  if (toggleFrames && panelFrames) {
    toggleFrames.addEventListener('click', () => {
      const collapsed = panelFrames.style.width === '0px';
      if (collapsed) {
        panelFrames.style.width = '';
        panelFrames.style.overflow = '';
        toggleFrames.textContent = '‹';
      } else {
        panelFrames.style.width = '0px';
        panelFrames.style.overflow = 'hidden';
        toggleFrames.textContent = '›';
      }
    });
  }

  if (toggleAdjust && panelAdjust) {
    toggleAdjust.addEventListener('click', () => {
      const collapsed = panelAdjust.style.width === '0px';
      if (collapsed) {
        panelAdjust.style.width = '';
        panelAdjust.style.overflow = '';
        toggleAdjust.textContent = '›';
      } else {
        panelAdjust.style.width = '0px';
        panelAdjust.style.overflow = 'hidden';
        toggleAdjust.textContent = '‹';
      }
    });
  }
}

// ─── Keyboard Shortcuts ───────────────────────────────────────────────────────

function initKeyboardShortcuts() {
  document.addEventListener('keydown', e => {
    // Skip if typing in input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    // Ctrl/Cmd + S → Download
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      document.getElementById('btn-download')?.click();
      return;
    }

    // U → Upload
    if (e.key === 'u' || e.key === 'U') {
      document.getElementById('file-input')?.click();
    }

    // C → Camera
    if (e.key === 'c' || e.key === 'C') {
      document.getElementById('btn-camera')?.click();
    }

    // R → Render
    if (e.key === 'r' || e.key === 'R') {
      document.getElementById('btn-render')?.click();
    }

    // +/- → Zoom
    if (e.key === '+' || e.key === '=') {
      document.getElementById('btn-zoom-in')?.click();
    }
    if (e.key === '-' || e.key === '_') {
      document.getElementById('btn-zoom-out')?.click();
    }

    // 0 → Reset zoom
    if (e.key === '0') {
      document.getElementById('btn-reset')?.click();
    }
  });
}
