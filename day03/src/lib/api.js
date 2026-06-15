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


// all posts
export async function getPosts() {
  return request('/api/posts');
}

// get by id
export async function getPostById(id) {
  return request(`/api/posts/${id}`);
}

// create
export async function createPost(data) {
  return request('/api/posts', {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// update
export async function updatePost(id, data) {
  return request(`/api/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// delete
export async function deletePost(id) {
  return request(`/api/posts/${id}`, {
    method: "DELETE",
  });
}
