const updateButton = document.getElementById('update-card');
const toggelThemeButton = document.getElementById('toggle-theme');

// Set up counter and cast to int
let updateCounter = document.querySelector('#profile-counter');
let count = parseInt(updateCounter.textContent, 10);

// Add listener for update button
updateButton.addEventListener('click', () => {

  // Declare profile object to store inputs
  const profile = {
    name: document.querySelector('#name-input').value,
    title: document.querySelector('#title-input').value,
    bio: document.querySelector('#bio-input').value
  }

  // Check for empty fields
  for (let key in profile) {
    if (profile[key] === ''.trim()) {
      alert(`Please enter your ${key}`);
      return;
    }
  }

  // Declare card fields
  const profileName = document.getElementById('profile-name');
  const profileTitle = document.getElementById('profile-title');
  const profileBio = document.getElementById('profile-bio');

  // Set card fields
  profileName.textContent = profile.name;
  profileTitle.textContent = profile.title;
  profileBio.textContent = profile.bio;

  // Increment counter and update field
  count += 1;
  updateCounter.textContent = count;

  // Clear inputs
  document.querySelector('#name-input').value = '';
  document.querySelector('#title-input').value = '';
  document.querySelector('#bio-input').value = '';

});

// Theme toggle button event listener
toggelThemeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
})
