/**
 * Photo Booth Pro Template Configuration
 * Centralized mapping for all social media platforms and their respective frames.
 */

const FRAME_CONFIG = {
    instagram: {
        post: {
            width: 1080,
            height: 1080,
            frames: [
                { id: 'insta-post-1', name: 'Minimalist Clean', file: 'frame1.png' },
                { id: 'insta-post-2', name: 'Cyberpunk Neon', file: 'frame2.png' },
                { id: 'insta-post-3', name: 'Elegant White', file: 'frame3.png' }
            ]
        },
        story: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'insta-story-1', name: 'Dreamy Gradient', file: 'frame1.png' },
                { id: 'insta-story-2', name: 'Magazine Border', file: 'frame2.png' },
                { id: 'insta-story-3', name: 'Cinematic Frame', file: 'frame3.png' }
            ]
        }
    },
    facebook: {
        post: {
            width: 1200,
            height: 630,
            frames: [
                { id: 'fb-post-1', name: 'Professional Blue', file: 'frame1.png' },
                { id: 'fb-post-2', name: 'Classic Corporate', file: 'frame2.png' },
                { id: 'fb-post-3', name: 'Modern Event', file: 'frame3.png' }
            ]
        },
        story: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'fb-story-1', name: 'Life Circle', file: 'frame1.png' },
                { id: 'fb-story-2', name: 'Family Vibes', file: 'frame2.png' },
                { id: 'fb-story-3', name: 'Community Highlight', file: 'frame3.png' }
            ]
        }
    },
    tiktok: {
        post: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'tiktok-post-1', name: 'Viral Heart', file: 'frame1.png' },
                { id: 'tiktok-post-2', name: 'For You Page', file: 'frame2.png' },
                { id: 'tiktok-post-3', name: 'Now Trending', file: 'frame3.png' }
            ]
        },
        story: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'tiktok-story-1', name: 'Glitch Mode', file: 'frame1.png' },
                { id: 'tiktok-story-2', name: 'Neon Beat', file: 'frame2.png' },
                { id: 'tiktok-story-3', name: 'Social Pulse', file: 'frame3.png' }
            ]
        }
    }
};

// Export if used in modules, otherwise accessible globally
if (typeof module !== 'undefined') {
    module.exports = FRAME_CONFIG;
}
