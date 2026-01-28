const usernameInput = document.getElementById('username');
const searchBtn = document.getElementById('search-btn');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const profileDiv = document.getElementById('profile');

searchBtn.addEventListener('click', searchUser);
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchUser();
    }
});

async function searchUser() {
    const username = usernameInput.value.trim();
    
    if (!username) {
        showError('Please enter a username');
        return;
    }
    
    showLoading();
    hideError();
    hideProfile();
    
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('User not found');
            } else if (response.status === 403) {
                throw new Error('API rate limit exceeded. Please try again later.');
            } else {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        }
        
        const userData = await response.json();
        displayProfile(userData);
        
    } catch (error) {
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            showError('Network error. Please check your internet connection.');
        } else {
            showError(error.message);
        }
    } finally {
        hideLoading();
    }
}

function displayProfile(user) {
  
    document.getElementById('avatar').src = user.avatar_url;
    document.getElementById('name').textContent = user.name || user.login;
    document.getElementById('login').textContent = `@${user.login}`;
    document.getElementById('bio').textContent = user.bio || 'No bio available';
    document.getElementById('repos').textContent = user.public_repos;
    document.getElementById('followers').textContent = user.followers;
    document.getElementById('following').textContent = user.following;
    document.getElementById('location').textContent = user.location || 'Not specified';
    document.getElementById('company').textContent = user.company || 'Not specified';
    document.getElementById('blog').textContent = user.blog || 'Not specified';
    document.getElementById('blog').href = user.blog ? user.blog : '#';
    document.getElementById('created-at').textContent = new Date(user.created_at).toLocaleDateString();
    document.getElementById('profile-link').href = user.html_url;
    
    showProfile();
}

function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function hideError() {
    errorDiv.style.display = 'none';
}

function showProfile() {
    profileDiv.style.display = 'block';
}

function hideProfile() {
    profileDiv.style.display = 'none';
}