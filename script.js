const filters = document.querySelectorAll(".filter");
const posts = document.querySelectorAll(".post-card");
const searchInput = document.querySelector("#searchInput");
const subscribeForm = document.querySelector("#subscribeForm");
const formMessage = document.querySelector("#formMessage");

let activeFilter = "all";

function updatePosts() {
  const query = searchInput.value.trim().toLowerCase();

  posts.forEach((post) => {
    const matchesFilter = activeFilter === "all" || post.dataset.category === activeFilter;
    const matchesSearch = post.dataset.title.toLowerCase().includes(query) || post.textContent.toLowerCase().includes(query);
    post.classList.toggle("hidden", !matchesFilter || !matchesSearch);
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updatePosts();
  });
});

searchInput.addEventListener("input", updatePosts);

subscribeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(subscribeForm).get("email");
  formMessage.textContent = `${email} 已加入更新列表。`;
  subscribeForm.reset();
});
