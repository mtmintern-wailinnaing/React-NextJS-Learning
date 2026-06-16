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

export async function registerUser(data){
  return request('/api/auth/register',{
    method: "POST",
    body: JSON.stringify(data),
  })
}

// login
export async function loginUser(data){
  return request('/api/auth/login',{
    method: "POST",
    body: JSON.stringify(data),
  })
}

// logout 
export async function logoutUser(){
  return request('/api/auth/logout',{
    method: "POST" 
  })
}
// all posts
export async function getPosts() {
  return request('/api/posts');
}

// get by id
export async function getPostById(id) {
  return request(`/api/posts/${id}`);
}

// create post
export async function createPost(formData) {
  return fetch('/api/posts', { // use fetch for image not include json
    method: "POST",
    body: formData, // should not json
  });
}

// update post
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
