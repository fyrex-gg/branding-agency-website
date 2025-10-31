/**
 * 3D Carousel Module
 * Handles the interactive 3D carousel for catalogue display
 */
(function() {
    'use strict';

    const carousel = document.querySelector('.carousel-3d-container');
    const items = document.querySelectorAll('.carousel-3d-item');

    if (!carousel || !items.length) {
        console.warn('Carousel elements not found');
        return;
    }

    /**
     * Configuration object for carousel behavior
     * Centralizes all magic numbers for easy customization
     */
    const CONFIG = {
        rotationDuration: 40,      // Seconds for full rotation (decreased for faster speed)
        totalItems: 14,             // Number of carousel items
        fadeEndAngle: 90,           // Angle where fade zone ends (degrees)
        swipeThreshold: 50,         // Minimum swipe distance in pixels
        tiltAngle: -5,             // 3D tilt angle for depth perception (degrees)
        carouselRadius: 600,       // Radius of 3D carousel (translateZ value in px)
        clickableDepthThreshold: -100  // Minimum Z-depth for clickable items (px) - negative allows items past 90°
    };

    let currentRotation = 0;
    const autoRotationSpeed = 360 / (CONFIG.rotationDuration * 60);
    const anglePerImage = 360 / CONFIG.totalItems;

    // Cache previous values to avoid unnecessary DOM updates
    const itemCache = new Map();

    /**
     * Update visual effects (blur, brightness, opacity) based on item position
     * Front 3 items are in focus, others fade based on direction
     */
    function updateItemEffects() {
        // Normalize currentRotation to 0-360 range first
        let normalizedRotation = currentRotation % 360;
        if (normalizedRotation < 0) normalizedRotation += 360;

        // Define zones based on item spacing
        // With 14 items: anglePerImage = 25.7°
        // Front zone should cover exactly the center item plus one on each side
        const frontZone = anglePerImage;              // Exactly one item spacing for front 3 items
        const fadeStartZone = anglePerImage * 2;      // Start fade after front 3
        const fadeEndZone = CONFIG.fadeEndAngle;      // End fade zone

        items.forEach((item, index) => {
            // Calculate item's base position
            const itemBaseAngle = index * anglePerImage;

            // Calculate where this item currently is from the viewer's perspective
            // When carousel rotates, items' positions change relative to viewer at front (0°)
            let relativeAngle = itemBaseAngle + normalizedRotation;

            // Normalize to -180 to 180 range (efficient modulo-based approach)
            relativeAngle = ((relativeAngle + 180) % 360) - 180;
            if (relativeAngle < -180) relativeAngle += 360;

            let blurAmount, brightness, opacity;
            const absAngle = Math.abs(relativeAngle);

            // Calculate visual effects based on position zones
            if (absAngle <= frontZone) {
                // FRONT ZONE: Center item + immediate neighbors (3 items total) - crystal clear
                blurAmount = 0;
                brightness = 1.0;
                opacity = 1.0;

            } else if (absAngle <= fadeStartZone) {
                // EDGE OF FRONT: Items just outside front 3, start subtle fade
                const edgeProgress = (absAngle - frontZone) / (fadeStartZone - frontZone);

                blurAmount = edgeProgress * 1;           // 0 to 1px blur (very subtle)
                brightness = 1.0 - (edgeProgress * 0.2); // 1.0 to 0.8
                opacity = 1.0 - (edgeProgress * 0.1);    // 1.0 to 0.9 (more visible)

            } else if (absAngle <= fadeEndZone) {
                // FADE ZONE: Items moving to the sides
                const fadeProgress = (absAngle - fadeStartZone) / (fadeEndZone - fadeStartZone);

                blurAmount = 1 + (fadeProgress * 2);     // 1 to 3px blur (reduced)
                brightness = 0.8 - (fadeProgress * 0.3); // 0.8 to 0.5
                opacity = 0.9 - (fadeProgress * 0.4);    // 0.9 to 0.5 (more visible)

            } else {
                // BACK ZONE: Items at the back (>90 degrees) - maximum fade, NO fade in
                const backProgress = (absAngle - fadeEndZone) / (180 - fadeEndZone);

                blurAmount = 3 + (backProgress * 1.5);   // 3 to 4.5px blur (reduced)
                brightness = 0.5 - (backProgress * 0.2); // 0.5 to 0.3
                opacity = 0.5 - (backProgress * 0.2);    // 0.5 to 0.3 (more visible)
            }

            // Calculate 3D depth (Z-position) of item relative to viewer
            // Using the carousel radius and rotation angle to get actual depth in 3D space
            const angleInRadians = (relativeAngle * Math.PI) / 180;
            const effectiveZ = CONFIG.carouselRadius * Math.cos(angleInRadians);

            // Calculate z-index based on 3D depth (items closer to viewer = higher z-index)
            // Map Z from -600 to 600 => z-index from 0 to 200
            const zIndex = Math.round(100 + (effectiveZ / CONFIG.carouselRadius) * 100);

            // Make items clickable based on 3D depth, not 2D angle
            // Items closer to the viewer (higher Z value) are clickable
            // This creates a natural, intuitive clickable zone based on visual prominence
            const pointerEvents = effectiveZ >= CONFIG.clickableDepthThreshold ? 'all' : 'none';

            // Only update z-index and pointer-events if they changed (reduces layout recalculations)
            if (item.style.zIndex !== zIndex.toString()) {
                item.style.zIndex = zIndex;
            }
            if (item.style.pointerEvents !== pointerEvents) {
                item.style.pointerEvents = pointerEvents;
            }

            // Cache visual effect values and only update if changed (reduces repaints)
            const cache = itemCache.get(index) || {};
            const blurChanged = Math.abs((cache.blur || 0) - blurAmount) > 0.01;
            const brightnessChanged = Math.abs((cache.brightness || 1) - brightness) > 0.01;
            const opacityChanged = Math.abs((cache.opacity || 1) - opacity) > 0.01;

            if (blurChanged || brightnessChanged || opacityChanged) {
                item.style.setProperty('--item-blur', blurAmount);
                item.style.setProperty('--item-brightness', brightness);
                item.style.setProperty('--item-opacity', opacity);
                itemCache.set(index, { blur: blurAmount, brightness: brightness, opacity: opacity });
            }
        });
    }

    /**
     * Main animation loop
     * Runs at 60fps using requestAnimationFrame for smooth rendering
     */
    function animate() {
        // Auto-rotation (smooth continuous rotation)
        currentRotation += autoRotationSpeed;

        // Apply 3D transforms for depth perception
        carousel.style.transform = `rotateX(${CONFIG.tiltAngle}deg) rotateY(${currentRotation}deg)`;
        updateItemEffects();
        requestAnimationFrame(animate);
    }

    // Start animation loop
    animate();

    /**
     * Cleanup function to remove event listeners
     * Prevents memory leaks if carousel is removed from DOM
     */
    function cleanup() {
        document.removeEventListener('keydown', handleKeyDown);
    }

    // Cleanup on page unload
    window.addEventListener('beforeunload', cleanup);

    /**
     * Handle keyboard navigation
     * @param {KeyboardEvent} e - Keyboard event object
     */
    function handleKeyDown(e) {
        if (e.key === 'ArrowLeft') {
            currentRotation -= anglePerImage;
            e.preventDefault();
        } else if (e.key === 'ArrowRight') {
            currentRotation += anglePerImage;
            e.preventDefault();
        }
    }

    // Attach keyboard event listener
    document.addEventListener('keydown', handleKeyDown);

    // Touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    /**
     * Handle touch start events
     * @param {TouchEvent} e - Touch event object
     */
    function handleTouchStart(e) {
        if (e.changedTouches && e.changedTouches[0]) {
            touchStartX = e.changedTouches[0].screenX;
        }
    }

    /**
     * Handle touch end events
     * @param {TouchEvent} e - Touch event object
     */
    function handleTouchEnd(e) {
        if (e.changedTouches && e.changedTouches[0]) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }
    }

    carousel.addEventListener('touchstart', handleTouchStart, { passive: true });
    carousel.addEventListener('touchend', handleTouchEnd, { passive: true });

    /**
     * Handle swipe gestures
     * Calculates swipe direction and rotates carousel accordingly
     */
    function handleSwipe() {
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > CONFIG.swipeThreshold) {
            if (diff > 0) {
                // Swiped left - rotate carousel left (natural physics)
                currentRotation -= anglePerImage;
            } else {
                // Swiped right - rotate carousel right (natural physics)
                currentRotation += anglePerImage;
            }
        }
    }
})();
