# Posts App

## What Are You Building?

You are building a simple **Posts App**.

The user can:

- See posts
- Add a post
- Edit a post
- Delete a post
- Search posts

---

## Very Important

We are using a **fake API**.

That means:

- The server does **not** save your changes
- If you refresh the page, all changes are gone

So you must:

- Store data in your own state
- Update it manually
- Re-render the UI

### Most Important Rule

After any action:

1. Update **state**
2. Re-render the **UI**

---

## How the App Is Built

The app is split into 4 parts:

1. **STATE** - stores data
2. **API** - sends requests
3. **UI** - displays data
4. **APP** - connects everything

Think of it like this:

```text
STATE = data
API   = communication
UI    = display
APP   = control flow
```

---

## Part 1: State - Closure

This part stores your data privately.

You must:

- Store posts in an array
- Add a new post
- Update a post
- Delete a post
- Track if the user is editing

### Important

Only **STATE** controls the data.

The **UI** must not store data.

---

## Part 2: API

This part only sends requests.

You must:

- `GET` posts
- `POST` a new post
- `PUT` an updated post
- `DELETE` a post

### Important

The **API** does not update your UI.

The **API** does not store real data.

You must update **STATE** yourself.

---

## Part 3: UI

This part only controls what the user sees.

You must:

- Show posts
- Create an **Edit** button
- Create a **Delete** button
- Fill the form when editing

### Important

The **UI** should not store posts.

It only displays what **STATE** gives it.

---

## Part 4: App - Main Logic

This part connects everything.

You must:

- Load posts when the app starts
- Call the API
- Update state
- Re-render the UI

This is where everything comes together.

---

## Exact Steps You Must Follow

## Step 1: Load Posts

- Call the API to get posts
- Save them in **STATE**
- Render them

---

## Step 2: Show Posts

- Loop through posts
- Show title and body
- Add an **Edit** button
- Add a **Delete** button

---

## Step 3: Create Post

- Call the API with `POST`
- Add the post to **STATE**
- Re-render the UI

---

## Step 4: Edit Post

- Fill the form with post data
- Set editing mode to `true`

---

## Step 5: Update Post

- Call the API with `PUT`
- Update the post in **STATE**
- Re-render the UI

---

## Step 6: Delete Post

- Call the API with `DELETE`
- Remove the post from **STATE**
- Re-render the UI

---

## Step 7: Search

- Filter posts from **STATE**
- Re-render the UI

---

## Most Common Mistakes

Avoid these mistakes:

- Expecting the API to save data
- Not updating **STATE** after an API call
- Not re-rendering the **UI**
- Storing data inside the **UI**

---

## Final Rule

**STATE controls everything.**

If the UI is wrong, the state is wrong.

Always follow this order:

```text
change STATE -> then render UI
```
