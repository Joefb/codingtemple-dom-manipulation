# codingtemple-dom-manipulation

### **Objective**

Create an interactive profile card that demonstrates DOM manipulation techniques including content updates, styling changes, and dynamic element creation.

### **Setup**

Create two files: profile\_card.html and profile\_card.js

### **HTML Structure**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile Card Builder</title>
    <style>
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .profile-card { 
            border: 2px solid #333; 
            padding: 20px; 
            margin: 20px 0; 
            border-radius: 10px;
            text-align: center;
        }
        .profile-card img { 
            width: 150px; 
            height: 150px; 
            border-radius: 50%; 
            object-fit: cover;
        }
        .controls { margin: 20px 0; }
        .controls input, .controls button { 
            margin: 5px; 
            padding: 8px; 
            border: 1px solid #ccc;
            border-radius: 4px;
        }
        .hidden { display: none; }
    </style>
</head>

<body>
    <div class="container">
        <h1>Profile Card Builder</h1>
        
        <div class="controls">
            <input type="text" id="name-input" placeholder="Enter name">
            <input type="text" id="title-input" placeholder="Enter job title">
            <input type="text" id="bio-input" placeholder="Enter bio">
            <button id="update-card">Update Card</button>
            <button id="toggle-theme">Toggle Theme</button>
        </div>
        
        <div id="profile-card" class="profile-card">
            <img id="profile-image" src="https://via.placeholder.com/150" alt="Profile Image">
            <h2 id="profile-name">Your Name</h2>
            <h3 id="profile-title">Your Title</h3>
              <p id="profile-bio">Your bio goes here...</p>
          </div>
        </div>
      
      <script src="profile_card.js"></script>
 </body>
</html>
```

### JavaScript Requirements

Your profile_card.js file should implement the following functionality:

1. **Update Card Content (15 minutes)**

- When "Update Card" is clicked, update the name, title, and bio with input values
- Use textContent or innerText for safe text updates
- Clear input fields after updating
- Handle empty inputs gracefully

1. **Theme Toggle (10 minutes)**

- Toggle between light and dark themes when "Toggle Theme" is clicked
- Use CSS classes or direct style manipulation
- Update background color, text color, and border color

1. **Update Counter (5 minutes)**

- Add a counter showing how many times the card has been updated
- Display the counter below the bio
- Only show the counter after the first update
