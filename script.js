// search when enter key is pressed
document.getElementById("username").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    getUser();
  }
});

// light and dark mode toggle
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.innerText = "DARK";
  } else {
    themeBtn.innerText = "LIGHT";
  }
});

// main function
async function getUser() {
  const userName = document.getElementById("username").value;
  const outputBox = document.getElementById("profile");

  if (userName === "") {
    outputBox.innerHTML = "Please enter username";
    return;
  }

  outputBox.innerHTML = "Loading...";

  try {
    // fetch user data
    const userRes = await fetch(
      "https://api.github.com/users/" + userName
    );

    if (!userRes.ok) {
      throw new Error();
    }

    const userData = await userRes.json();

    // fetch repos
    const repoRes = await fetch(
      "https://api.github.com/users/" + userName + "/repos"
    );

    const repoData = await repoRes.json();

    let repoHtml = "";

    repoData.slice(0, 5).forEach(function (repo) {
      repoHtml +=
        "<li><a href='" +
        repo.html_url +
        "' target='_blank'>" +
        repo.name +
        "</a> (" +
        repo.stargazers_count +
        ")</li>";
    });

    outputBox.innerHTML =
      "<img src='" +
      userData.avatar_url +
      "' width='100' style='border-radius:50%'>" +
      "<h2>" +
      (userData.name || userData.login) +
      "</h2>" +
      "<p>" +
      (userData.bio || "No bio available") +
      "</p>" +
      "<p>Followers: " +
      userData.followers +
      "</p>" +
      "<p>Public Repos: " +
      userData.public_repos +
      "</p>" +
      "<h3>Top Repositories</h3>" +
      "<ul>" +
      repoHtml +
      "</ul>" +
      "<a href='" +
      userData.html_url +
      "' target='_blank'>View GitHub Profile</a>";
  } catch (error) {
    outputBox.innerHTML = "User not found";
  }
}
