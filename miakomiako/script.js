const form = document.getElementById("addPost");
const title = document.getElementById("title");
const body = document.getElementById("body");
const posts = document.getElementById("posts");

const postsArray = JSON.parse(localStorage.getItem("postsList")) || [];

const addNewPost = async () => {
  const newPost = {
    title: title.value,
    body: body.value,
    userId: 10,
  };

  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(newPost),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });
  const json = await response.json();

  if (json) {
    postsArray.push(json);
    localStorage.setItem("postsList", JSON.stringify(postsArray));

    const post = document.createElement("div");
    const postTitle = document.createElement("h3");
    const postBody = document.createElement("p");

    postTitle.textContent = json.title;
    postBody.textContent = json.body;

    post.appendChild(postTitle);
    post.appendChild(postBody);
    post.classList.add("post");

    posts.append(post);
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addNewPost();
});

const getAllPosts = () => {
  for (json of postsArray) {
    const post = document.createElement("div");
    const postTitle = document.createElement("h3");
    const postBody = document.createElement("p");

    postTitle.textContent = json.title;
    postBody.textContent = json.body;

    post.appendChild(postTitle);
    post.appendChild(postBody);
    post.classList.add("post");

    posts.append(post);
  }
};
getAllPosts();

const clearAll = document.getElementById("clearAll");

clearAll.addEventListener("click", () => {
  localStorage.removeItem("postsList");
  posts.innerHTML = "";
});
