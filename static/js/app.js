// Dark mode toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check for saved dark mode preference
    const darkModePreference = localStorage.getItem('darkMode');
    if (darkModePreference === 'enabled') {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon(true);
    }

    // Create dark mode toggle button if it doesn't exist
    if (!document.querySelector('.dark-mode-toggle')) {
        const darkModeToggle = document.createElement('button');
        darkModeToggle.className = 'dark-mode-toggle';
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        document.body.appendChild(darkModeToggle);

        // Add event listener to toggle button
        darkModeToggle.addEventListener('click', function() {
            const isDarkMode = document.body.classList.toggle('dark-mode');
            updateDarkModeIcon(isDarkMode);
            
            // Save preference to localStorage
            if (isDarkMode) {
                localStorage.setItem('darkMode', 'enabled');
            } else {
                localStorage.setItem('darkMode', 'disabled');
            }
        });
    }

    // Initialize comment forms
    initializeCommentForms();

    // Add lazy loading to images
    addLazyLoading();

    // Add share functionality to posts
    addShareFunctionality();

    // Add smooth scrolling
    addSmoothScrolling();
});

// Update dark mode icon based on current state
function updateDarkModeIcon(isDarkMode) {
    const icon = document.querySelector('.dark-mode-toggle i');
    if (icon) {
        if (isDarkMode) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

// Initialize comment forms
function initializeCommentForms() {
    const commentForms = document.querySelectorAll('.comment-form');
    commentForms.forEach(form => {
        form.addEventListener('submit', function(event) {
            const postId = this.dataset.postId;
            const commentInput = this.querySelector('.comment-input');
            const commentText = commentInput.value.trim();
            
            if (commentText === '') {
                event.preventDefault();
                return;
            }
            
            // Clear input after submission
            commentInput.value = '';
        });
    });
}

// Add lazy loading to images
function addLazyLoading() {
    const images = document.querySelectorAll('.post-image, .profile-pic');
    images.forEach(img => {
        img.loading = 'lazy';
    });
}

// Add share functionality
function addShareFunctionality() {
    const shareButtons = document.querySelectorAll('.share-button');
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const postId = this.dataset.postId;
            const postUrl = `${window.location.origin}/post/${postId}`;
            
            if (navigator.share) {
                navigator.share({
                    title: 'Check out this post!',
                    url: postUrl
                }).catch(console.error);
            } else {
                // Fallback for browsers that don't support Web Share API
                navigator.clipboard.writeText(postUrl).then(() => {
                    const originalText = this.textContent;
                    this.textContent = 'Link copied!';
                    setTimeout(() => {
                        this.textContent = originalText;
                    }, 2000);
                }).catch(console.error);
            }
        });
    });
}

// Add smooth scrolling
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Double-click to like post
document.addEventListener('DOMContentLoaded', function() {
    const postImages = document.querySelectorAll('.post-image');
    postImages.forEach(img => {
        img.addEventListener('dblclick', function() {
            const postId = this.closest('.post-card').id;
            const likeButton = document.querySelector(`a[href="/like-post/${postId}"]`);
            if (likeButton) {
                likeButton.click();
                
                // Show heart animation
                const heart = document.createElement('div');
                heart.classList.add('like-heart');
                heart.innerHTML = '<i class="fas fa-heart"></i>';
                this.parentNode.appendChild(heart);
                
                setTimeout(() => {
                    heart.remove();
                }, 1000);
            }
        });
    });
});
