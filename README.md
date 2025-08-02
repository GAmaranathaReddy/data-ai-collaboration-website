# Data & AI University Collaboration Website

A professional website showcasing the framework for university collaboration in Data & AI technologies, including curriculum development, research initiatives, and e-learning platform for internships.

## 🌐 Live Demo

Visit the live website: [Your GitHub Pages URL will be here]

## 🚀 Quick Start

### Prerequisites
- Node.js 20 or higher
- pnpm (recommended) or npm

### Local Development
1. Clone this repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start the development server:
   ```bash
   pnpm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production
```bash
pnpm run build
```

## 📦 GitHub Pages Deployment

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Setup Instructions:

1. **Create a new GitHub repository**
   - Go to [GitHub](https://github.com) and create a new repository
   - Name it something like `data-ai-collaboration-website`
   - Make it public (required for free GitHub Pages)

2. **Upload your code**
   - Download and extract the source code zip file
   - Upload all files to your GitHub repository
   - Make sure the `.github/workflows/deploy.yml` file is included

3. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll down to "Pages" section
   - Under "Source", select "Deploy from a branch"
   - Select "gh-pages" branch
   - Click "Save"

4. **Automatic Deployment**
   - Every time you push to the `main` branch, GitHub Actions will automatically build and deploy your site
   - Your website will be available at: `https://[your-username].github.io/[repository-name]`

### Manual Deployment (Alternative)

If you prefer manual deployment:

1. Build the project:
   ```bash
   pnpm run build
   ```

2. The `dist` folder contains your built website

3. You can upload the contents of the `dist` folder to any web hosting service

## 🛠️ Technology Stack

- **React 19** - Modern UI library
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful and accessible UI components
- **Lucide React** - Beautiful icons
- **React Router** - Client-side routing

## 📁 Project Structure

```
├── src/
│   ├── components/ui/     # Reusable UI components
│   ├── assets/           # Static assets
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Application entry point
├── public/              # Public assets
├── .github/workflows/   # GitHub Actions workflows
└── dist/               # Built files (generated)
```

## 🎨 Features

- **Responsive Design** - Works on all devices
- **Modern UI** - Professional and clean interface
- **Interactive Navigation** - Tabbed content organization
- **Document Downloads** - Ready for integration with actual files
- **SEO Friendly** - Optimized for search engines
- **Fast Loading** - Optimized build with Vite

## 📄 Content Sections

1. **Overview** - Project objectives and collaboration areas
2. **Curriculum** - B.Tech and MCA program frameworks
3. **Research** - Industry trends and findings
4. **Documents** - Downloadable resources (MOU, curriculum, research)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

## 📞 Contact

For questions about the collaboration framework or technical issues with the website, please create an issue in this repository.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

