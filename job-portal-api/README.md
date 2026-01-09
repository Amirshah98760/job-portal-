# Job Portal API - Laravel Backend

AI-powered job portal backend API built with Laravel 11, MySQL, and OpenAI integration.

## Features

- **Authentication**: Laravel Sanctum-based authentication with role-based access control
- **Three User Roles**: Job Seeker, Employer, and Admin
- **AI-Powered CV Parsing**: Extracts skills, experience, and qualifications using OpenAI
- **Intelligent Job Matching**: Matches job seekers with relevant jobs based on skills and requirements
- **Candidate Ranking**: Ranks applicants for employers using AI-powered matching algorithms
- **RESTful API**: Comprehensive API endpoints for all functionalities

## Requirements

- PHP >= 8.2
- Composer
- MySQL 5.7+ or MariaDB 10.3+
- Node.js & NPM (for asset compilation)
- OpenAI API Key

## Installation

1. **Clone the repository and navigate to backend directory:**
   ```bash
   cd job-portal-api
   ```

2. **Install dependencies:**
   ```bash
   composer install
   ```

3. **Set up environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configure database in `.env`:**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=job_portal
   DB_USERNAME=root
   DB_PASSWORD=your_password
   ```

5. **Configure OpenAI API Key:**
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

6. **Configure Frontend URL:**
   ```env
   FRONTEND_URL=http://localhost:3000
   ```

7. **Run migrations:**
   ```bash
   php artisan migrate
   ```

8. **Create storage link:**
   ```bash
   php artisan storage:link
   ```

9. **Start the development server:**
   ```bash
   php artisan serve
   ```

   The API will be available at `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user
- `GET /api/user` - Get current user

### Job Seeker Endpoints
- `POST /api/jobseeker/cv/upload` - Upload and parse CV
- `GET /api/jobseeker/jobs/recommended` - Get recommended jobs
- `POST /api/jobseeker/jobs/{id}/apply` - Apply for a job
- `GET /api/jobseeker/applications` - Get user's applications

### Employer Endpoints
- `POST /api/employer/company/profile` - Update company profile
- `GET /api/employer/jobs` - Get employer's jobs
- `POST /api/employer/jobs` - Create new job
- `PUT /api/employer/jobs/{id}` - Update job
- `DELETE /api/employer/jobs/{id}` - Delete job
- `GET /api/employer/jobs/{id}/applicants` - Get ranked applicants for a job

### Admin Endpoints
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/{id}/approve` - Approve employer
- `DELETE /api/admin/users/{id}` - Delete user
- `GET /api/admin/jobs` - Get all jobs
- `DELETE /api/admin/jobs/{id}` - Delete job
- `GET /api/admin/statistics` - Get platform statistics

## Database Schema

- **users**: User accounts with roles (job_seeker, employer, admin)
- **job_seekers**: Job seeker profiles with CV data and parsed information
- **employers**: Employer/company profiles with approval status
- **jobs**: Job postings with requirements and details
- **applications**: Job applications with AI match scores
- **admin_actions**: Admin activity log

## AI Services

### CVParserService
- Parses uploaded CV files (PDF, DOCX, TXT)
- Extracts personal information, skills, experience, and education
- Uses OpenAI GPT-4o-mini for intelligent parsing

### JobMatchingService
- Matches job seekers with relevant jobs
- Calculates match scores based on skills and requirements
- Uses semantic similarity for better matching

### CandidateRankingService
- Ranks applicants for specific job postings
- Considers skills, experience, education, and overall fit
- Returns ranked list with AI-generated scores

## Security

- Laravel Sanctum for API authentication
- Role-based middleware for endpoint protection
- Password hashing with bcrypt
- CORS configuration for frontend integration
- Input validation on all endpoints

## Testing

```bash
php artisan test
```

## Deployment

1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false`
3. Run `php artisan config:cache`
4. Run `php artisan route:cache`
5. Run `php artisan view:cache`
6. Ensure storage and bootstrap/cache directories are writable
7. Configure web server (Apache/Nginx) to point to `public` directory

## Notes

- Ensure OpenAI API key has sufficient credits
- CV parsing works best with well-formatted documents
- AI matching improves with more detailed job requirements
- File uploads are stored in `storage/app/public/cvs`

## License

MIT License
