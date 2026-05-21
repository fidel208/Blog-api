const AUTH_URL = "http://localhost:5000/api/auth/login";
const POSTS_URL = "http://localhost:5000/api/posts";

const loginView = document.getElementById("login-view");
const dashboardView = document.getElementById("dashboard-view");
const token = localStorage.getItem("admin_token");

// Toggle panel visibility based on local state token
if (!token) {
  loginView.style.display = "block";
} else {
  dashboardView.style.display = "block";
}

// LOGIN HANDLER
document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const response = await fetch(AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
      }),
    });
    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("admin_token", data.token); // Save Bearer verification token
      localStorage.setItem("author_id", data.user.id);
      window.location.reload();
    } else {
      alert(data.error || "Authentication rejected.");
    }
  } catch (err) {
    alert("Server connection timed out.");
  }
});

// CREATE POST HANDLER (Attaching JWT string)
document.getElementById("post-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const authToken = localStorage.getItem("admin_token");
  const authorId = localStorage.getItem("author_id");

  try {
    const response = await fetch(POSTS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`, // Token validation payload injection
      },
      body: JSON.stringify({
        title: document.getElementById("post-title").value,
        content: document.getElementById("post-content").value,
        published: document.getElementById("post-published").checked,
        // 💡 FIXED: Parse string ID into an Integer matching your Prisma Schema relational field type
        authorId: parseInt(authorId, 10),
      }),
    });

    if (response.ok) {
      alert("Post processed successfully!");
      document.getElementById("post-form").reset();
    } else {
      const errData = await response.json();
      alert(`Error: ${errData.error}`);
    }
  } catch (err) {
    alert("Transmission crash.");
  }
});

// LOGOUT HANDLER
document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("author_id");
  window.location.reload();
});

const REG_URL = "http://localhost:5000/api/auth/register";

// REGISTER NEW ADMIN HANDLER
document
  .getElementById("register-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    // Grab your current login token to prove you are an authenticated admin
    const authToken = localStorage.getItem("admin_token");

    try {
      const response = await fetch(REG_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`, // Verification string injection
        },
        body: JSON.stringify({
          username: document.getElementById("reg-username").value,
          email: document.getElementById("reg-email").value,
          password: document.getElementById("reg-password").value,
          role: "ADMIN", // Ensures the new user is given administrative rights
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Success: Admin user "${data.user.username}" created perfectly!`);
        document.getElementById("register-form").reset();
      } else {
        alert(`Registration Failed: ${data.error}`);
      }
    } catch (err) {
      alert("Network transmission error while creating user.");
    }
  });
