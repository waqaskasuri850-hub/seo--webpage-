// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Real-time data updates simulation
    simulateRealTimeUpdates();
    
    // Intersection Observer for animations
    setupScrollAnimations();
});

// Simulate real-time data updates
function simulateRealTimeUpdates() {
    const metricValues = document.querySelectorAll('.metric-value');
    const statusDot = document.querySelector('.status-dot');
    
    if (metricValues.length > 0) {
        setInterval(() => {
            metricValues.forEach(metric => {
                if (metric.textContent.includes('%')) {
                    const currentValue = parseFloat(metric.textContent);
                    const newValue = currentValue + (Math.random() - 0.5) * 2;
                    metric.textContent = newValue.toFixed(1) + '%';
                } else if (metric.textContent.includes('+')) {
                    const currentValue = parseInt(metric.textContent.replace('+', ''));
                    const newValue = currentValue + Math.floor(Math.random() * 10);
                    metric.textContent = '+' + newValue;
                }
            });
        }, 5000); // Update every 5 seconds
    }
    
    // Pulse animation for status dot
    if (statusDot) {
        setInterval(() => {
            statusDot.style.opacity = '0.3';
            setTimeout(() => {
                statusDot.style.opacity = '1';
            }, 500);
        }, 3000);
    }
}

// Setup scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.tool-card, .seo-tool-card, .marketing-tool-card, .insight-card, .feature-card, .media-tool-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Add CSS for animations and new features
const style = document.createElement('style');
style.textContent = `
    .tool-card, .seo-tool-card, .marketing-tool-card, .insight-card, .feature-card, .media-tool-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 80px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 80px);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: 2rem;
            transition: left 0.3s ease;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            margin: 1rem 0;
        }
    }
`;
document.head.appendChild(style);

// Performance monitoring
function trackPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
                
                console.log(`Page load time: ${loadTime}ms`);
                
                // Send to analytics if needed
                if (loadTime > 3000) {
                    console.warn('Page load time is slow. Consider optimization.');
                }
            }, 0);
        });
    }
}

// SEO-friendly URL handling
function updateURL(hash) {
    if (history.pushState) {
        history.pushState(null, null, hash);
    } else {
        location.hash = hash;
    }
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    const hash = window.location.hash;
    if (hash) {
        const targetSection = document.querySelector(hash);
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            window.scrollTo(0, targetPosition);
        }
    }
});

// Initialize performance tracking
trackPerformance();

// Add loading states to CTA buttons
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
                
                // Show success message
                showNotification('Action completed successfully!', 'success');
            }, 2000);
        });
    });
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    if (type === 'success') {
        notification.style.background = '#28a745';
    } else if (type === 'error') {
        notification.style.background = '#dc3545';
    } else {
        notification.style.background = '#17a2b8';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Lazy loading for images (if any are added later)
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// Initialize lazy loading
setupLazyLoading();

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            document.querySelector('.mobile-menu-toggle').classList.remove('active');
        }
    }
});

// Add focus management for accessibility
document.addEventListener('DOMContentLoaded', function() {
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #667eea';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
});

// Export functions for potential external use
window.KASURITECH = {
    showNotification,
    updateURL,
    trackPerformance,
    analyzeVideoSEO,
    generateThumbnails
};

// Image Upload and Thumbnail Generation
document.addEventListener('DOMContentLoaded', function() {
    const imageInput = document.getElementById('imageInput');
    const imageUploadArea = document.getElementById('imageUploadArea');
    const thumbnailPreview = document.getElementById('thumbnailPreview');
    const thumbnailGrid = document.getElementById('thumbnailGrid');

    if (imageInput) {
        imageInput.addEventListener('change', handleImageUpload);
    }

    if (imageUploadArea) {
        imageUploadArea.addEventListener('dragover', handleDragOver);
        imageUploadArea.addEventListener('drop', handleDrop);
        imageUploadArea.addEventListener('click', () => imageInput.click());
    }
});

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        generateThumbnails(file);
    }
}

function handleDragOver(event) {
    event.preventDefault();
    event.currentTarget.style.borderColor = '#667eea';
}

function handleDrop(event) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        generateThumbnails(file);
    }
}

function generateThumbnails(imageFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageUrl = e.target.result;
        
        // Generate different thumbnail variations
        const thumbnails = [
            { name: 'Professional', style: 'professional' },
            { name: 'Bold & Bright', style: 'bold' },
            { name: 'Minimalist', style: 'minimalist' },
            { name: 'Gradient', style: 'gradient' },
            { name: 'Modern', style: 'modern' },
            { name: 'Classic', style: 'classic' }
        ];

        thumbnailGrid.innerHTML = '';
        thumbnails.forEach(thumb => {
            const thumbElement = createThumbnail(imageUrl, thumb.name, thumb.style);
            thumbnailGrid.appendChild(thumbElement);
        });

        document.getElementById('thumbnailPreview').style.display = 'block';
        showNotification('Thumbnails generated successfully!', 'success');
    };
    reader.readAsDataURL(imageFile);
}

function createThumbnail(imageUrl, name, style) {
    const thumbDiv = document.createElement('div');
    thumbDiv.className = 'thumbnail-item';
    thumbDiv.innerHTML = `
        <div class="thumbnail ${style}">
            <img src="${imageUrl}" alt="Thumbnail">
            <div class="thumbnail-overlay">
                <h4>${name}</h4>
                <button class="download-btn" onclick="downloadThumbnail(this)">Download</button>
            </div>
        </div>
    `;
    return thumbDiv;
}

function downloadThumbnail(button) {
    // Simulate download functionality
    showNotification('Thumbnail downloaded!', 'success');
}

// Video SEO Analysis
function analyzeVideoSEO() {
    const description = document.getElementById('videoDescription').value;
    if (!description.trim()) {
        showNotification('Please enter a video description first!', 'error');
        return;
    }

    // Simulate AI analysis
    const suggestions = generateVideoSuggestions(description);
    displayVideoSuggestions(suggestions);
    document.getElementById('seoSuggestions').style.display = 'block';
    showNotification('Video SEO analysis completed!', 'success');
}

function generateVideoSuggestions(description) {
    // AI-powered suggestions based on description
    const keywords = extractKeywords(description);
    const title = generateTitle(description, keywords);
    const seoScore = calculateSEOScore(description, keywords);
    
    return {
        title: title,
        keywords: keywords,
        score: seoScore
    };
}

function extractKeywords(description) {
    const commonKeywords = [
        'tutorial', 'review', 'how to', 'tips', 'guide', 'best', 'top', 'ultimate',
        'complete', 'beginner', 'advanced', 'professional', 'expert', 'secrets',
        'strategies', 'methods', 'techniques', 'tools', 'software', 'apps'
    ];
    
    const words = description.toLowerCase().split(' ');
    const foundKeywords = commonKeywords.filter(keyword => 
        words.some(word => word.includes(keyword) || keyword.includes(word))
    );
    
    return foundKeywords.length > 0 ? foundKeywords : ['tutorial', 'guide', 'tips'];
}

function generateTitle(description, keywords) {
    const firstKeyword = keywords[0] || 'tutorial';
    const words = description.split(' ').slice(0, 5);
    return `${words.join(' ')} - Complete ${firstKeyword.charAt(0).toUpperCase() + firstKeyword.slice(1)} Guide`;
}

function calculateSEOScore(description, keywords) {
    let score = 50;
    
    // Length bonus
    if (description.length > 100) score += 20;
    if (description.length > 200) score += 10;
    
    // Keyword bonus
    score += keywords.length * 5;
    
    // Content quality bonus
    if (description.includes('how') || description.includes('what') || description.includes('why')) score += 10;
    
    return Math.min(score, 100);
}

function displayVideoSuggestions(suggestions) {
    document.getElementById('suggestedTitle').textContent = suggestions.title;
    
    const keywordContainer = document.getElementById('keywordSuggestions');
    keywordContainer.innerHTML = suggestions.keywords.map(keyword => 
        `<span class="keyword-tag">${keyword}</span>`
    ).join('');
    
    const scoreElement = document.getElementById('seoScore');
    scoreElement.innerHTML = `
        <div class="score-circle">
            <span class="score-number">${suggestions.score}</span>
            <span class="score-label">/100</span>
        </div>
        <div class="score-feedback">
            ${getScoreFeedback(suggestions.score)}
        </div>
    `;
}

function getScoreFeedback(score) {
    if (score >= 90) return 'Excellent! Your video is highly optimized.';
    if (score >= 80) return 'Great! Your video is well optimized.';
    if (score >= 70) return 'Good! Your video has good optimization potential.';
    if (score >= 60) return 'Fair! Consider adding more keywords and details.';
    return 'Needs improvement! Add more descriptive content and keywords.';
}

function copyToClipboard(elementId) {
    const text = document.getElementById(elementId).textContent;
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy to clipboard', 'error');
    });
}
