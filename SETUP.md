# Keeno Urbex: setup guide

You only do this once. Afterwards you post at `your-site.netlify.app/admin`
without needing Claude or any code. Everything below is free.
Button names on GitHub and Netlify change now and then, so they may look slightly different.

## 1. Put the files on GitHub

1. Make a free account at github.com.
2. Click **+** (top right) > **New repository**. Name it `keeno-urbex`. Choose Public or Private, then **Create repository**.
3. On the new empty repository, click **uploading an existing file**.
4. Unzip this project on your computer. Open the folder and drag **everything inside it** into the GitHub page (folders `site` and `content`, plus `build.js`, `package.json`, `netlify.toml`, `SETUP.md`).
5. Click **Commit changes**.

## 2. Tell the admin page which repository to use

1. In your repository, open `site/admin/config.yml` and click the pencil icon.
2. Change `YOUR-GITHUB-USERNAME/keeno-urbex` to your real username, for example `angel123/keeno-urbex`.
3. Click **Commit changes**. (You will fix the two `YOUR-SITE-NAME` lines in step 4.)

## 3. Publish the site with Netlify

1. Make a free account at netlify.com. Choose **Sign up with GitHub**.
2. Click **Add new site** > **Import an existing project** > **GitHub**, and pick `keeno-urbex`.
3. Leave the settings as they are (they come from `netlify.toml`) and click **Deploy**.
4. After about a minute the site is live at a random address like `bright-fox-123.netlify.app`.
   You can change it under **Site configuration** > **Change site name**.
5. Go back to `site/admin/config.yml` on GitHub and replace both `YOUR-SITE-NAME` with your site name. Commit.

## 4. Allow yourself to log in to /admin

1. On GitHub: click your profile picture > **Settings** > **Developer settings** > **OAuth Apps** > **New OAuth App**.
   - Application name: `Keeno admin`
   - Homepage URL: your Netlify site address (`https://your-site.netlify.app`)
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   Click **Register application**, then **Generate a new client secret**. Keep this page open.
2. On Netlify: your site > **Site configuration** > **Access & security** > **OAuth** > **Install provider**.
   Choose **GitHub**, paste in the **Client ID** and **Client Secret** from GitHub, and click **Install**.

## 5. Post something

1. Go to `https://your-site.netlify.app/admin` and click **Login with GitHub**.
2. Click **New Post**, add a title, cover photo, photos and text, then **Publish**.
3. The site updates by itself after about a minute.

Only GitHub accounts with access to your repository can log in, so nobody else can post.
The **Site settings** entry in the admin lets you set the hero photo, about photo and about text.

## 6. Get contact form messages by email

On Netlify: **Forms** > **Form notifications** > **Add notification** > **Email notification**. Pick the form called `contact`
and enter keenourbex@gmail.com. Messages are also stored under **Forms**.

## Later: your own domain

Under **Domain management** on Netlify you can buy or connect a domain such as keenourbex.com (roughly 10 to 15 USD a year).
redeploy
k
