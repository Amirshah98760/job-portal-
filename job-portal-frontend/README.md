# Job Portal Frontend - React + Vite

Modern, responsive React frontend built with Vite for the AI-powered job portal with TailwindCSS styling.

## Features

- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Role-Based Dashboards**: Separate dashboards for Job Seekers, Employers, and Admins
- **AI-Powered Features**: CV upload with AI parsing, job recommendations, and candidate ranking
- **Real-time Updates**: Live status updates and match scores
- **User-Friendly UI**: Clean, modern interface with intuitive navigation

## Requirements

- Node.js >= 16.x
- NPM or Yarn

## Installation

1. **Navigate to frontend directory:**
   ```bash
   cd job-portal-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── auth/           # Login and Register components
│   ├── common/         # Navbar, Footer, Loader
│   ├── jobseeker/      # Job seeker dashboard components
│   ├── employer/       # Employer dashboard components
│   └── admin/          # Admin panel components
├── contexts/           # AuthContext for state management
├── services/           # API service layer
├── App.jsx             # Main app component with routing
└── main.jsx            # Application entry point
```

## Environment Variables

- `VITE_API_URL` - Backend API base URL (default: http://localhost:8000/api)

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Deployment

### Netlify/Vercel
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables (VITE_API_URL)
5. Deploy

### Traditional Hosting
1. Run `npm run build`
2. Upload `dist` folder contents to web server
3. Configure server to serve `index.html` for all routes
4. Ensure API URL is correct for production

## Notes

- Ensure backend API is running before starting frontend
- CORS must be configured on backend to allow frontend requests
- Authentication tokens are stored in localStorage
- All API requests include authentication headers automatically

## License

MIT License