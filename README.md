# AI-Powered Job Portal

A complete full-stack job portal application with AI-powered CV parsing, intelligent job matching, and candidate ranking. Built with React.js frontend and Laravel backend API integrated with OpenAI.

## 🚀 Features

### For Job Seekers
- 📄 Upload and parse CV with AI extraction
- 🎯 Receive personalized job recommendations
- 📊 View match scores for each job
- 📋 Track application status
- 🔍 Skill-based job matching

### For Employers
- 📝 Post and manage job listings
- 👥 View ranked candidate applications
- 🤖 AI-powered candidate ranking
- ✅ Company profile management
- 📈 Application tracking

### For Admins
- 👤 User management
- ✅ Company approval system
- 📊 Platform statistics
- 🛡️ Job moderation
- 📝 Activity logging

## 🛠️ Technology Stack

### Frontend
- React.js 18
- Vite (Build Tool)
- TailwindCSS 3
- React Router DOM
- Axios
- Context API

### Backend
- Laravel 11
- MySQL
- Laravel Sanctum (Authentication)
- OpenAI API (GPT-4o-mini)
- RESTful API

## 📋 Prerequisites

- PHP >= 8.2
- Composer
- Node.js >= 16.x
- NPM
- MySQL 5.7+
- OpenAI API Key

## 🔧 Installation

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd job-portal-api
   ```

2. Install dependencies:
   ```bash
   composer install
   ```

3. Copy environment file:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. Configure `.env`:
   ```env
   DB_DATABASE=job_portal
   DB_USERNAME=root
   DB_PASSWORD=your_password
   OPENAI_API_KEY=your_openai_key
   FRONTEND_URL=http://localhost:3000
   ```

5. Run migrations:
   ```bash
   php artisan migrate
   php artisan storage:link
   ```

6. Start server:
   ```bash
   php artisan serve
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd job-portal-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:3000`

## 🎯 Usage

### Getting Started

1. **Register an Account**
   - Choose role: Job Seeker or Employer
   - Fill in required information
   - Complete registration

2. **For Job Seekers:**
   - Upload your CV (PDF, DOCX, or TXT)
   - AI will parse and extract your skills
   - Browse recommended jobs with match scores
   - Apply for jobs with one click
   - Track your applications

3. **For Employers:**
   - Complete company profile
   - Wait for admin approval (if required)
   - Post job listings with requirements
   - View ranked applicants with AI scores
   - Manage applications

4. **For Admins:**
   - Access admin dashboard
   - Approve company registrations
   - Manage users and jobs
   - View platform statistics

## 📁 Project Structure

```
job-portal/
├── job-portal-api/          # Laravel backend
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   └── Services/        # AI services
│   ├── database/migrations/
│   └── routes/api.php
│
├── job-portal-frontend/     # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   └── services/
│   └── public/
│
└── README.md
```

## 🔐 Authentication

The application uses Laravel Sanctum for API authentication:
- Token-based authentication
- Role-based access control
- Secure password hashing
- CSRF protection

## 🤖 AI Features

### CV Parsing
- Extracts personal information
- Identifies skills and technologies
- Parses work experience
- Extracts education details

### Job Matching
- Semantic skill matching
- Experience level consideration
- Overall fit calculation
- Match score (0-100%)

### Candidate Ranking
- Multi-factor scoring
- Skill relevance analysis
- Experience evaluation
- Education assessment

## 🧪 Testing

### Backend
```bash
cd job-portal-api
php artisan test
```

### Frontend
```bash
cd job-portal-frontend
npm test
```

## 📦 Deployment

### Backend Deployment
1. Set production environment variables
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Configure web server (Apache/Nginx)
5. Point web server to `public` directory

### Frontend Deployment
1. Build production bundle: `npm run build`
2. Deploy `build` folder to hosting service
3. Configure environment variables
4. Set up API URL for production

## 🔒 Security Considerations

- All passwords are hashed
- API endpoints protected with middleware
- Role-based access control
- Input validation on all forms
- CORS configuration
- SQL injection protection (Eloquent ORM)
- XSS protection

## 📝 API Documentation

See `job-portal-api/README.md` for detailed API endpoint documentation.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- OpenAI for AI capabilities
- Laravel community
- React community
- TailwindCSS team

## 📞 Support

For issues and questions, please open an issue on the repository.

---

**Built with ❤️ using React and Laravel**
