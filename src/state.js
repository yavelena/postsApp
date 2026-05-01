/* =========================================
            State module   
========================================== */

export const State = (function()
{
    let posts = [];
    let nextPostId = 1; 
    let editingPostId = null; 

    function setPosts(newPosts)
    {
        posts = [...newPosts];
        const maxId = posts.reduce((max, post) => Math.max(max, post.id), 0);
        nextPostId = maxId + 1;
    }

    function getPosts()
    {
        return [...posts];
    } // end getPosts

    function addPost(post)
    {
        const newPost = {
            ...post,
            id: nextPostId++
        };
        posts = [newPost, ...posts];
        
        return newPost;
    }
    
    function deletePost(postId)
    {
        posts = posts.filter(post => post.id !== postId);
    }

    // Edit / Update Post 

    function getPostById(postId)
    {
        return posts.find(post => post.id === postId) || null;
    }

    function updatePost(updatedPost)
    {
        posts = posts.map(post => post.id === updatedPost.id ? { ...post, ...updatedPost } : post);
    }

    function setEditingPostId (postId) {
        editingPostId = postId;
    }
    function getEditingPostId() {
        return editingPostId;
    }
    function clearEditingPostId() {
        editingPostId = null;
    }



    return {
        setPosts,
        getPosts,
        addPost,
        deletePost,
        getPostById,
        updatePost,
        setEditingPostId,
        getEditingPostId,
        clearEditingPostId
    };

} // end State module

)();