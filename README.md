# Facebook Graph API Demo (HTML/CSS/JS)

Client-side playground to call Facebook Graph API v24.0. Paste a valid user access token, choose a user (or `me`), and fetch profile details or the latest posts. Built with plain HTML, CSS, and JavaScript—no bundler or server required.

## Features
- Fetch profile fields (`id`, `name`, `link`, `picture`).
- Fetch recent posts (latest 5 with `id`, `message`, `created_time`, `permalink_url`).
- Status badge for idle/loading/success/error and pretty-printed JSON responses.
- Colorful, modern UI.

## Prerequisites
- A Facebook User Access Token with the permissions your calls need (e.g., `public_profile` for profile data, `user_posts` for posts).
- A modern browser.

## Get an access token quickly
1. Open Graph API Explorer: https://developers.facebook.com/tools/explorer
2. Select your app (or a test app).
3. Choose **Get Token → Get User Access Token**.
4. Select scopes you need (e.g., `public_profile`, `user_posts`), complete prompts, then copy the generated token.

Official docs: https://developers.facebook.com/docs/graph-api/

## Install / Run
No install needed.

1) Clone or download this folder.  
2) Open `index.html` directly in your browser.

## Usage
1. Paste your access token into **Access Token**.
2. Set **User ID** (leave `me` to use the token’s user).
3. Click:
   - **Get Profile** → calls `/{userId}` with fields `id,name,link,picture.height(240){url}`.
   - **Get Recent Posts** → calls `/{userId}/posts` with fields `id,message,created_time,permalink_url` and `limit=5`.
4. See the JSON response in the output panel; the status pill shows loading/success/error.
5. **Clear Output** resets the view.

## Notes & Tips
- Don’t ship real tokens; this is a client-only demo.
- Tokens from the Explorer are short-lived and tied to your user/permissions.
- Ensure CORS is allowed for the endpoint and that your token has the scopes for the data you request.

## Files
- `index.html` – layout and controls.
- `styles.css` – colorful, modern styling.
- `app.js` – Graph API calls and UI wiring (uses `fetch`).

