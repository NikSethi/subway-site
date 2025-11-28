// Navigation functionality with GSAP SVG animation
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-button');
    const workSection = document.getElementById('work-section');
    const aboutSection = document.getElementById('about-section');
    
    // GSAP timeline for animations
    let currentTimeline = null;
    
    // Function to animate path drawing
    function animatePath(pathElement, duration = 2) {
        if (currentTimeline) {
            currentTimeline.kill();
        }
        
        currentTimeline = gsap.timeline();
        
        // Get the path length for accurate animation
        const pathLength = pathElement.getTotalLength();
        
        // Ensure the path is hidden initially
        gsap.set(pathElement, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength
        });
        
        // Animate the drawing
        currentTimeline.to(pathElement, {
            strokeDashoffset: 0,
            duration: duration,
            ease: "power2.inOut"
        });
        
        return currentTimeline;
    }
    
    // Function to switch between sections
    function switchSection(targetSection) {
        // Remove active class from all buttons and sections
        navButtons.forEach(button => button.classList.remove('active'));
        workSection.classList.remove('active');
        aboutSection.classList.remove('active');
        
        // Add active class to clicked button and corresponding section
        const activeButton = document.querySelector(`[data-section="${targetSection}"]`);
        activeButton.classList.add('active');
        
        if (targetSection === 'work') {
            workSection.classList.add('active');
            // Animate work path
            setTimeout(() => {
                const workPath = document.querySelector('.work-path-line');
                if (workPath) {
                    animatePath(workPath);
                }
            }, 300);
        } else if (targetSection === 'about') {
            aboutSection.classList.add('active');
            // Animate about path
            setTimeout(() => {
                const aboutPath = document.querySelector('.about-path-line');
                if (aboutPath) {
                    animatePath(aboutPath);
                }
            }, 300);
        }
    }
    
    // Add click event listeners to navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            switchSection(section);
        });
    });
    
    // Keyboard navigation support
    document.addEventListener('keydown', function(event) {
        if (event.key === '1') {
            switchSection('work');
        } else if (event.key === '2') {
            switchSection('about');
        }
    });
    
    // Initialize with work section active and animate
    switchSection('work');
});

// GSAP preparation - ready for future animations
const gsapReady = {
    // Work section elements
    workElements: {
        path: document.querySelector('.work-path-line'),
        nodes: document.querySelectorAll('.work-node'),
        labels: document.querySelectorAll('.work-label')
    },
    
    // About section elements
    aboutElements: {
        path: document.querySelector('.about-path-line'),
        nodes: document.querySelectorAll('.about-node'),
        text: document.querySelector('.about-text')
    },
    
    // Navigation elements
    navElements: {
        buttons: document.querySelectorAll('.nav-button'),
        circles: document.querySelectorAll('.nav-circle'),
        texts: document.querySelectorAll('.nav-text')
    }
};

// Export for potential GSAP integration
window.gsapReady = gsapReady;
