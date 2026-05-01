const postsContainer = document.getElementById('postsContainer');
const statusMessage = document.getElementById('loadingMessage');
const errorMessage = document.getElementById('errorMessage');
const postForm = document.getElementById('postForm');
const postIdInput = document.getElementById('postId');
const titleInput = document.getElementById('titleInput');
const bodyInput = document.getElementById('bodyInput');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');


function setStatus(message='') {
    statusMessage.textContent = message;
}

function showError(isError, message = '') {
    errorMessage.textContent = message;
    errorMessage.classList.toggle('hidden', !isError);
}

/*=================================================
            Render Posts 
=================================================*/

function renderPosts(posts, statusText = null) {
    postsContainer.innerHTML = '';
    
    if (posts.length === 0) {
        setStatus(statusText ?? 'No posts to display.');
        postsContainer.innerHTML = '<p>No posts found.</p>';
        return;
    }

    setStatus(statusText ?? `${posts.length} posts shown.`);

    posts.forEach(post => {
        const article = document.createElement('article');
        article.classList.add('post-card');
        article.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <div class="post-actions">
                <button type="button" data-action="edit" data-id="${post.id}">Edit</button>
                <button type="button" data-action="delete" data-id="${post.id}">Delete</button>
            </div>
        `;
        postsContainer.appendChild(article);
    });
} // end renderPosts



function getFormData() {
    return {
        id: postIdInput.value ? Number(postIdInput.value) : null,
        title: titleInput.value.trim(),
        body: bodyInput.value.trim(),
    }
}

function resetForm() {
    postForm.reset();
    formTitle.textContent = 'Create New Post';
    submitBtn.textContent = 'Create Post';
    cancelBtn.classList.add('hidden');
    postIdInput.value = ''; 
}

function getSearchQuery() {
    return searchInput.value.trim();
}

function fillForm(post) {
    postIdInput.value = post.id;
    titleInput.value = post.title;
    bodyInput.value = post.body;
    formTitle.textContent = 'Edit Post';
    submitBtn.textContent = 'Update Post';
    cancelBtn.classList.remove('hidden');
}



export const UI = {
    setStatus,
    showError,
    renderPosts,

    getFormData,
    resetForm,
    getSearchQuery,
    fillForm,

    postForm,
    postsContainer,
    searchInput,
    cancelBtn
}