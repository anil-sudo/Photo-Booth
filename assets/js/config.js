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
                { id: 'insta-post-3', name: 'Elegant White', file: 'frame3.png' },
                { id: 'insta-post-4', name: 'Minimalist Boho', file: 'frame4.svg' },
                { id: 'insta-post-5', name: 'Retro Film Strip', file: 'frame5.svg' },
                { id: 'insta-post-6', name: 'Golden Hour Glow', file: 'frame6.svg' },
                { id: 'insta-post-7', name: 'Moody Shadows', file: 'frame7.svg' },
                { id: 'insta-post-8', name: 'Modern Magazine', file: 'frame8.svg' },
                { id: 'insta-post-9', name: 'Art Deco Gold', file: 'frame9.svg' },
                { id: 'insta-post-10', name: 'Cyberpunk Glow', file: 'frame10.svg' },
                { id: 'insta-post-11', name: 'Soft Pastel Dream', file: 'frame11.svg' },
                { id: 'insta-post-12', name: 'Classic Polaroid', file: 'frame12.svg' },
                { id: 'insta-post-13', name: 'Luxury Marble', file: 'frame13.svg' }
            ]
        },
        story: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'insta-story-1', name: 'Dreamy Gradient', file: 'frame1.png' },
                { id: 'insta-story-2', name: 'Magazine Border', file: 'frame2.png' },
                { id: 'insta-story-3', name: 'Cinematic Frame', file: 'frame3.png' },
                { id: 'insta-story-4', name: 'Minimalist Boho', file: 'frame4.svg' },
                { id: 'insta-story-5', name: 'Retro Film Strip', file: 'frame5.svg' },
                { id: 'insta-story-6', name: 'Golden Hour Glow', file: 'frame6.svg' },
                { id: 'insta-story-7', name: 'Moody Shadows', file: 'frame7.svg' },
                { id: 'insta-story-8', name: 'Modern Magazine', file: 'frame8.svg' },
                { id: 'insta-story-9', name: 'Art Deco Gold', file: 'frame9.svg' },
                { id: 'insta-story-10', name: 'Cyberpunk Glow', file: 'frame10.svg' },
                { id: 'insta-story-11', name: 'Soft Pastel Dream', file: 'frame11.svg' },
                { id: 'insta-story-12', name: 'Classic Polaroid', file: 'frame12.svg' },
                { id: 'insta-story-13', name: 'Luxury Marble', file: 'frame13.svg' }
            ]
        }
    },
    facebook: {
        post: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'fb-post-1', name: 'Professional Blue', file: 'frame1.png' },
                { id: 'fb-post-2', name: 'Classic Corporate', file: 'frame2.png' },
                { id: 'fb-post-3', name: 'Modern Event', file: 'frame3.png' },
                { id: 'fb-post-4', name: 'Spring Bloom', file: 'frame4.svg' },
                { id: 'fb-post-5', name: 'Tropical Oasis', file: 'frame5.svg' },
                { id: 'fb-post-6', name: 'Ethereal Butterflies', file: 'frame6.svg' },
                { id: 'fb-post-7', name: 'Hanging Vines', file: 'frame7.svg' },
                { id: 'fb-post-8', name: 'Sunset Dream', file: 'frame8.svg' },
                { id: 'fb-post-9', name: 'Wildflower Garden', file: 'frame9.svg' },
                { id: 'fb-post-10', name: 'Celestial Night', file: 'frame10.svg' },
                { id: 'fb-post-11', name: 'Boho Dried Flowers', file: 'frame11.svg' },
                { id: 'fb-post-12', name: 'Ocean Mist', file: 'frame12.svg' },
                { id: 'fb-post-13', name: 'Enchanted Forest', file: 'frame13.svg' }
            ]
        },
        story: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'fb-story-1', name: 'Life Circle', file: 'frame1.png' },
                { id: 'fb-story-2', name: 'Family Vibes', file: 'frame2.png' },
                { id: 'fb-story-3', name: 'Community Highlight', file: 'frame3.png' },
                { id: 'fb-story-4', name: 'Spring Bloom', file: 'frame4.svg' },
                { id: 'fb-story-5', name: 'Tropical Oasis', file: 'frame5.svg' },
                { id: 'fb-story-6', name: 'Ethereal Butterflies', file: 'frame6.svg' },
                { id: 'fb-story-7', name: 'Hanging Vines', file: 'frame7.svg' },
                { id: 'fb-story-8', name: 'Sunset Dream', file: 'frame8.svg' },
                { id: 'fb-story-9', name: 'Wildflower Garden', file: 'frame9.svg' },
                { id: 'fb-story-10', name: 'Celestial Night', file: 'frame10.svg' },
                { id: 'fb-story-11', name: 'Boho Dried Flowers', file: 'frame11.svg' },
                { id: 'fb-story-12', name: 'Ocean Mist', file: 'frame12.svg' },
                { id: 'fb-story-13', name: 'Enchanted Forest', file: 'frame13.svg' }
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
                { id: 'tiktok-post-3', name: 'Now Trending', file: 'frame3.png' },
                { id: 'tiktok-post-4', name: 'Minimalist Boho', file: 'frame4.svg' },
                { id: 'tiktok-post-5', name: 'Retro Film Strip', file: 'frame5.svg' },
                { id: 'tiktok-post-6', name: 'Golden Hour Glow', file: 'frame6.svg' },
                { id: 'tiktok-post-7', name: 'Moody Shadows', file: 'frame7.svg' },
                { id: 'tiktok-post-8', name: 'Modern Magazine', file: 'frame8.svg' },
                { id: 'tiktok-post-9', name: 'Art Deco Gold', file: 'frame9.svg' },
                { id: 'tiktok-post-10', name: 'Cyberpunk Glow', file: 'frame10.svg' },
                { id: 'tiktok-post-11', name: 'Soft Pastel Dream', file: 'frame11.svg' },
                { id: 'tiktok-post-12', name: 'Classic Polaroid', file: 'frame12.svg' },
                { id: 'tiktok-post-13', name: 'Luxury Marble', file: 'frame13.svg' }
            ]
        },
        story: {
            width: 1080,
            height: 1920,
            frames: [
                { id: 'tiktok-story-1', name: 'Glitch Mode', file: 'frame1.png' },
                { id: 'tiktok-story-2', name: 'Neon Beat', file: 'frame2.png' },
                { id: 'tiktok-story-3', name: 'Social Pulse', file: 'frame3.png' },
                { id: 'tiktok-story-4', name: 'Minimalist Boho', file: 'frame4.svg' },
                { id: 'tiktok-story-5', name: 'Retro Film Strip', file: 'frame5.svg' },
                { id: 'tiktok-story-6', name: 'Golden Hour Glow', file: 'frame6.svg' },
                { id: 'tiktok-story-7', name: 'Moody Shadows', file: 'frame7.svg' },
                { id: 'tiktok-story-8', name: 'Modern Magazine', file: 'frame8.svg' },
                { id: 'tiktok-story-9', name: 'Art Deco Gold', file: 'frame9.svg' },
                { id: 'tiktok-story-10', name: 'Cyberpunk Glow', file: 'frame10.svg' },
                { id: 'tiktok-story-11', name: 'Soft Pastel Dream', file: 'frame11.svg' },
                { id: 'tiktok-story-12', name: 'Classic Polaroid', file: 'frame12.svg' },
                { id: 'tiktok-story-13', name: 'Luxury Marble', file: 'frame13.svg' }
            ]
        }
    }
};

// Export if used in modules, otherwise accessible globally
if (typeof module !== 'undefined') {
    module.exports = FRAME_CONFIG;
}
