const API_URL = "http://localhost:5000/api/posts";

async function fetchBlogPosts() {
  try {
    const response = await fetch(API_URL);
    const posts = await response.json();
    const container = document.getElementById("posts-container");

    if (posts.length === 0) {
      container.innerHTML = "<p>No articles published yet.</p>";
      return;
    }

    container.innerHTML = posts
      .map(
        (post) => `
          <article class="post-card">
            <h2><a class="post-title" href="post.html?id=${post.id}">${post.title}</a></h2>
            <div class="meta">Published on ${new Date(post.createdAt).toLocaleDateString()} | Comments: ${post._count.comments}</div>
            <p>${post.content.substring(0, 150)}...</p>
          </article>
        `,
      )
      .join("");
  } catch (error) {
    document.getElementById("posts-container").innerHTML =
      "<p>Error loading blog posts.</p>";
  }
}

fetchBlogPosts();
