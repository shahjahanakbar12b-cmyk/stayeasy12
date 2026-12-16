# StayEase Hotel Reservation Website

StayEase is a responsive, front-end hotel reservation demo built with HTML, CSS, and vanilla JavaScript. It uses sample hotel listings and browser-side interactions only. It does not connect to a hotel inventory, send contact messages, collect payments, or create real reservations.

## Project structure

```text
stayease/
├── index.html    # Page content, search, listings, and dialogs
├── style.css     # Responsive visual design
├── script.js     # Search, filters, hotel details, booking, and contact interactions
├── README.md     # Setup and deployment guide
└── vercel.json   # Static hosting configuration
```

## Run locally

Open `index.html` in a browser, or use an optional local static server such as the VS Code Live Server extension. No package installation or build command is required.

## Deploy with GitHub and Vercel

### 1. Create a GitHub repository

1. Sign in to [GitHub](https://github.com/) and open the repository [`shahjahanakbar12b-cmyk/stayeasy12`](https://github.com/shahjahanakbar12b-cmyk/stayeasy12).
2. Choose whether it is public or private.
3. If you already have this project locally, create the repository without adding a separate README or other starter files.

### 2. Push the project

Open a terminal in the folder containing `index.html`, then run:

```bash
git init
git add index.html style.css script.js README.md vercel.json
git commit -m "Create StayEase hotel reservation demo"
git branch -M main
git remote add origin https://github.com/shahjahanakbar12b-cmyk/stayeasy12.git
git push -u origin main
```

If Git is already initialized or a remote is already configured, skip those setup commands and push the files to the existing repository.

### 3. Import the repository into Vercel

1. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
2. Connect your GitHub account if prompted, find the `stayease` repository, and select **Import**.
3. Choose **Other** or **No Framework Detected** as the framework preset.
4. Leave the build command and output directory empty. Set the project root to the folder containing `index.html`.
5. Select **Deploy**. Vercel will serve `index.html` as the home page and provide a deployment URL.

### 4. Make changes and publish them

Edit the HTML, CSS, or JavaScript files, then commit and push:

```bash
git add index.html style.css script.js
git commit -m "Update StayEase website"
git push
```

When the repository is connected, a push to the configured production branch (usually `main`) automatically starts a new Vercel deployment. Other branches can create preview deployments based on your Vercel project settings.

### 5. Verify the update

1. Open the Vercel project and go to **Deployments**.
2. Confirm a new deployment is listed for the commit you pushed and that it completed successfully.
3. Open the production URL from the Vercel dashboard and check the updated site. Refresh the browser if it still shows a cached version.

The booking form, prices, and confirmation on the website are demonstrations only; real reservations would require a secure booking service and backend integration.
