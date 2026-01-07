// <div class="controls">
//     <input type="text" id="name-input" placeholder="Enter name">
//     <input type="text" id="title-input" placeholder="Enter job title">
//     <input type="text" id="bio-input" placeholder="Enter bio">
//     <button id="update-card">Update Card</button>
//     <button id="toggle-theme">Toggle Theme</button>
// </div>
//
// <div id="profile-card" class="profile-card">
//     <img id="profile-image" src="https://via.placeholder.com/150" alt="Profile Image">
//     <h2 id="profile-name">Your Name</h2>
//     <h3 id="profile-title">Your Title</h3>
//     <p id="profile-bio">Your bio goes here...</p>
// </div>

// <div class="counter-div">
//     <span>Profile Update Counter:</span>
//     <span id="profile-counter">0</span>
// </div>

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

toggelThemeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
})
