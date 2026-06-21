const username = document.getElementById("username");
const searchBtn = document.getElementById("search-btn");
const profileContainer = document.getElementById("profile-container");

searchBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    const user = username.value.trim();
    fetchprofile(user);
})

async function fetchprofile(user){
      if (user === "") {
        console.log("Please enter username");
        return;
    }

    const url = `https://api.github.com/users/${user}`;

   try{
const response = await fetch(url);
const data = await response.json();

// if user not found

if (!response.ok) {
            profileContainer.innerHTML = "User not found ❌";
            return;
        }

displayProfile(data);
   }
   catch(error){
    // 4. Network/server error
        profileContainer.innerHTML = "Network error. Try again later ⚠️";
        console.log(error);
   }
}

function displayProfile(data){
    const profileHTML = `
    <div class="profile">
        <img src="${data.avatar_url}" alt="${data.login}'s avatar" class="avatar">
        <h2>${data.name || data.login}</h2>
        <p>${data.bio || "No bio available"}</p>
        <p>Public Repos: ${data.public_repos}</p>
        <p>Followers: ${data.followers}</p>
        <p>Following: ${data.following}</p>
        <a href="${data.html_url}" target="_blank">View Profile</a>
    </div>
    `;
    profileContainer.innerHTML = profileHTML;
}