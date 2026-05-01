import { API } from './api.js';
import { State } from './state.js';
import { UI } from './ui.js';

/*=================================================
            Main Application Logic
=================================================*/

async function main()
{
    // Load and Render Posts 
    try
    {
        UI.setStatus('Loading posts...');
        UI.showError(false);
        // get from API 
        const posts = await API.getPosts();
        State.setPosts(posts);
        UI.renderPosts(State.getPosts());
        // console.log(posts);
    }
    catch (error)
    {
        console.error(error);
        UI.showError(true, 'Failed to load posts. Please try again later.');
        UI.setStatus('Failed to load posts.');
    }
}


/*=================================================
            Create / Update Post 
=================================================*/

async function handlePostCreate(postData){
    try
    {
        UI.showError(false);
        
        const createdPost = await API.createPost({
            title: postData.title,
            body: postData.body,
            userId: 1
        });

        State.addPost(createdPost);
        
        const posts = State.getPosts();
        
        UI.renderPosts(
            posts, 
            `Post created successfully. ${posts.length} posts total.`
        );
        
        UI.resetForm();
    } 
    catch (error){
        console.error(error);
        UI.showError(true, `Failed to create post. Error: ${error.message}`);
    }
}

async function handlePostUpdate(postId, updatedData)
{
    try
    {
        UI.showError(false);
        
        // MOCK Data for Update: id = 100
        const updatedPost = await API.updatePost(100, {
            title: updatedData.title,
            body: updatedData.body,
            userId: 1
        });

        // ignore API response and update state directly since API doesn't actually update
        State.updatePost(updatedData);
        
        const posts = State.getPosts();
        
        UI.renderPosts(
            posts, 
            `Post updated successfully. ${posts.length} posts total.`
        );

        UI.resetForm();
    } 
    catch (error) 
    {
        console.error(error);
        UI.showError(true, `Failed to update post. Error: ${error.message}`);
    }
}

async function handleFormSubmit(event)
{
    event.preventDefault();

    const formData = UI.getFormData();
    
    if (!formData.title || !formData.body) {
        UI.showError(true, 'Title and body are required.');
        return;
    }

    const editingPostId = State.getEditingPostId();

    if (editingPostId) {
        await handlePostUpdate(editingPostId, formData);
        return;
    }

    await handlePostCreate(formData);
}


function handleCancelEdit()
{
    State.clearEditingPostId();
    UI.resetForm();
    UI.setStatus('Edit cancelled. You can create a new post.');
}

/*=================================================
            Delete Post 
=================================================*/

async function handlePostAction(event)
{
    //console.log("Target: ", event.target); // where the event happened
    //console.log("Current target: ", event.currentTarget); // where the event listener is attached
    
    const button = event.target.closest('button[data-action]');
    //console.log("Button: ", button);  
    if (!button) return; // Clicked outside of a button

    const action = button.getAttribute('data-action');
    const postId = Number(button.getAttribute('data-id'));
    // console.log("Action: ", action, "\nPost ID: ", postId);
    
    if (action === 'edit') 
    {
        const postToEdit = State.getPostById(postId);
        
        if (!postToEdit) 
        {
            UI.showError(true, 'Post not found for editing.');
            return;
        }

        State.setEditingPostId(postId);
        UI.fillForm(postToEdit);
        UI.setStatus(`Editing post with ID ${postId}.`);

        return;
    }
    
    if (action === 'delete') 
    {
        try{
            UI.showError(false);
            await API.deletePost(postId);
            State.deletePost(postId);
            console.log(`Post with ID ${postId} deleted.`);
            const posts = State.getPosts();
            UI.renderPosts(posts, `Post deleted successfully. ${posts.length} posts remaining.`);
        } catch (error){
            console.error(error);
            UI.showError(true, `Failed to delete post. Error: ${error.message}`);
        }
    }
}


/*=================================================
            Filter Search Post 
=================================================*/

function getFilteredPosts(query) 
{
    const allPosts = State.getPosts();
    
    if (!query) return allPosts;

    // filter by title only!
    return allPosts.filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase())
    ); 
}

function handleSearchInput()
{
    const query = UI.getSearchQuery();
    if (query.length < 2) {
        return;
    }
    const filteredPosts = getFilteredPosts(query);
    UI.renderPosts(filteredPosts, `Showing results for "${query}". ${filteredPosts.length} posts found.`);
}


/*=================================================
            EVENT LISTENERS 
=================================================*/

UI.postForm.addEventListener('submit', handleFormSubmit);
UI.postsContainer.addEventListener('click', handlePostAction);
UI.searchInput.addEventListener('input', handleSearchInput);
UI.cancelBtn.addEventListener('click', handleCancelEdit);

main();  // <-- running the main function to start the app 