/* =========================================
            API module   
========================================== */

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const api_path_builder = base => path => `${base}${path}`;
const api_path = api_path_builder(API_BASE_URL);

async function requestJson(url, options = {}, message='Request') {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`${message} failed. Status: ${response.status}`);
    }
    try{
        return response.json();
    }
    catch {
        return
    };
}


export const API = {
    
    getPosts: () => requestJson(api_path('/posts'), {}, 'Fetch posts'),

    createPost: (post) => requestJson(
        api_path('/posts'),
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(post),
        }, 'Create post'
    ),

    updatePost: (postId, updatedData) => requestJson(
        api_path(`/posts/${postId}`),
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedData),
        }, 'Update post'
    ),

    deletePost: (postId) => requestJson(
        api_path(`/posts/${postId}`), 
        {
            method: 'DELETE'
        }, 'Delete post')
};

