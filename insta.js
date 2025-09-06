// Instagram Clone JavaScript

// Wait for the page to load completely
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all video elements with class 'post-video'
    const videos = document.querySelectorAll('.post-video');
    
    // Make sure all videos start paused
    videos.forEach(video => {
        video.pause();
        video.currentTime = 0; // Reset to beginning
        video.muted = true; // Ensure videos are muted
        
        // Ensure corresponding icon is set to play and visible
        const container = video.parentElement;
        let icon = container.querySelector('.fa-play, .fa-pause');
        if (icon) {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
            icon.style.display = 'block'; // Make sure icon is visible
        }
    });
    
    console.log(`Found ${videos.length} videos. All videos set to paused with play icons.`);
});

// Function to play a specific video
function playVideo(videoElement) {
    videoElement.play();
}

// Function to pause a specific video
function pauseVideo(videoElement) {
    videoElement.pause();
}

// Function to stop a specific video (pause and reset)
function stopVideo(videoElement) {
    videoElement.pause();
    videoElement.currentTime = 0;
}

// Function to toggle play/pause for a video with icon change
function toggleVideo(videoElement) {
    const container = videoElement.parentElement;
    let playPauseIcon = container.querySelector('.fa-play, .fa-pause');
    
    if (videoElement.paused) {
        videoElement.play();
        // Change to pause icon or hide icon when playing
        if (playPauseIcon) {
            playPauseIcon.classList.remove('fa-play');
            playPauseIcon.classList.add('fa-pause');
            // Optionally hide icon when playing
            playPauseIcon.style.display = 'none';
        }
    } else {
        videoElement.pause();
        // Show play icon when paused
        if (playPauseIcon) {
            playPauseIcon.classList.remove('fa-pause');
            playPauseIcon.classList.add('fa-play');
            playPauseIcon.style.display = 'block';
        }
    }
}

// Add click event listeners to all videos for toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const videos = document.querySelectorAll('.post-video');
    
    videos.forEach(video => {
        // Add click event to toggle play/pause
        video.addEventListener('click', function() {
            toggleVideo(this);
        });
        
        // Optional: Add hover effects
        video.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // Add click event listeners to play/pause icons
    const playPauseIcons = document.querySelectorAll('.fa-play, .fa-pause');
    
    playPauseIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent video click event
            const video = this.parentElement.querySelector('.post-video');
            if (video) {
                toggleVideo(video);
            }
        });
        
        // Add pointer cursor to icons
        icon.style.cursor = 'pointer';
    });
    
    // Add double-click functionality for liking posts
    addLikeFunctionality();
});

// Function to handle post liking
function addLikeFunctionality() {
    // Get all post images and videos
    const postImages = document.querySelectorAll('.post-img img, .post-img video');
    
    postImages.forEach(element => {
        element.addEventListener('dblclick', function(e) {
            e.preventDefault(); // Prevent default double-click behavior
            
            // Find the heart icon in the same post
            const postContainer = this.closest('.post'); // Assuming posts have 'post' class
            if (!postContainer) {
                // If no post container, look for heart icon in the next sibling or parent
                const postIcons = this.parentElement.nextElementSibling;
                if (postIcons && postIcons.classList.contains('post-icons')) {
                    const heartIcon = postIcons.querySelector('.fa-heart');
                    if (heartIcon) {
                        toggleLike(heartIcon);
                    }
                }
            } else {
                const heartIcon = postContainer.querySelector('.fa-heart');
                if (heartIcon) {
                    toggleLike(heartIcon);
                }
            }
            
            // Add visual feedback for double-click
            showLikeAnimation(this);
        });
        
        // Add cursor pointer for images/videos
        element.style.cursor = 'pointer';
    });
    
    // Also add click functionality to heart icons
    const heartIcons = document.querySelectorAll('.fa-heart');
    heartIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            toggleLike(this);
        });
        icon.style.cursor = 'pointer';
    });
}

// Function to toggle like state
function toggleLike(heartIcon) {
    if (heartIcon.classList.contains('fa-regular')) {
        // Like the post
        heartIcon.classList.remove('fa-regular');
        heartIcon.classList.add('fa-solid');
        heartIcon.style.color = '#ff3040'; // Instagram pink/red color
        
        // Update like count (optional)
        updateLikeCount(heartIcon, 1);
    } else {
        // Unlike the post
        heartIcon.classList.remove('fa-solid');
        heartIcon.classList.add('fa-regular');
        heartIcon.style.color = 'white'; // Default color
        
        // Update like count (optional)
        updateLikeCount(heartIcon, -1);
    }
}

// Function to update like count
function updateLikeCount(heartIcon, change) {
    const postIcons = heartIcon.closest('.post-icons');
    if (postIcons) {
        const likeCountElement = postIcons.querySelector('div:nth-child(2)'); // "100M Likes" div
        if (likeCountElement && likeCountElement.textContent.includes('Likes')) {
            let text = likeCountElement.textContent;
            // Simple increment/decrement (you can make this more sophisticated)
            if (change > 0) {
                if (text.includes('100M')) {
                    likeCountElement.textContent = text.replace('100M', '100M+1');
                }
            } else {
                if (text.includes('100M+1')) {
                    likeCountElement.textContent = text.replace('100M+1', '100M');
                }
            }
        }
    }
}

// Function to show like animation
function showLikeAnimation(element) {
    // Create a heart animation element
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.fontSize = '3rem';
    heart.style.color = '#ff3040';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = 'likeAnimation 1s ease-out forwards';
    
    // Position the heart in the center of the clicked element
    const rect = element.getBoundingClientRect();
    heart.style.left = (rect.left + rect.width / 2 - 25) + 'px';
    heart.style.top = (rect.top + rect.height / 2 - 25) + 'px';
    
    document.body.appendChild(heart);
    
    // Remove the heart after animation
    setTimeout(() => {
        document.body.removeChild(heart);
    }, 1000);
}

// Function to pause all videos
function pauseAllVideos() {
    const videos = document.querySelectorAll('.post-video');
    videos.forEach(video => {
        pauseVideo(video);
    });
}

// Function to stop all videos
function stopAllVideos() {
    const videos = document.querySelectorAll('.post-video');
    videos.forEach(video => {
        stopVideo(video);
    });
}

// Keyboard controls
document.addEventListener('keydown', function(event) {
    switch(event.key) {
        case ' ': // Spacebar - pause all videos
            event.preventDefault();
            pauseAllVideos();
            break;
        case 'Escape': // Escape key - stop all videos
            stopAllVideos();
            break;
    }
});

// Pause videos when page loses focus
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        pauseAllVideos();
    }
});


