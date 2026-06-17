async function request(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options, // spread
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(JSON.stringify(data));
  }
  return res.json();
}

// register
export async function registerUser(data) {
  return request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// login
export async function loginUser(data) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// logout
export async function logoutUser() {
  return request("/api/auth/logout", {
    method: "POST",
  });
}
// all posts
export async function getPosts() {
  return request("/api/posts");
}

// get by id
export async function getPostById(id) {
  return request(`/api/posts/${id}`);
}

// create post
export async function createPost(formData) {
  const response = await fetch("/api/posts", {
    // use fetch for image not include json
    method: "POST",
    body: formData, // should not json
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}

// update post
export async function updatePost(id, formData) {
  const response = await fetch(`/api/posts/${id}`, {
    // use fetch for image not include json
    method: "PUT",
    body: formData, // should not json
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}

// delete
export async function deletePost(id) {
  return request(`/api/posts/${id}`, {
    method: "DELETE",
  });
}
