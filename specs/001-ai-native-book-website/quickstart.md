# Quickstart Guide: AI-Native Book Website

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git for version control

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-native-book-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Setup shadcn/ui components** (if not already configured)
   ```bash
   npx shadcn-ui@latest init
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to see the application

## Adding Book Content

1. Navigate to the `/content/chapters/` directory
2. Create new MDX files following the naming convention `chapter-{number}.mdx`
3. Each chapter should contain exactly 2 topics as specified in the requirements
4. Use standard Markdown syntax with React components where needed

## Environment Variables

No environment variables are required for this project as it's a static site with no backend dependencies.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production version
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check for code issues
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests

## Deployment

The application is configured for deployment on Vercel. Simply connect your repository to Vercel and it will automatically build and deploy on pushes to the main branch.

For manual deployment:
1. Build the application: `npm run build`
2. The output will be in the `out/` directory
3. Deploy the contents of the `out/` directory to your hosting service