# Quick Database Setup Guide

## 🚀 Fast Setup (Windows)

### Step 1: Install XAMPP (if not installed)
- Download from: https://www.apachefriends.org/
- Install and start **Apache** and **MySQL** services

### Step 2: Create Database

**Option A: Using Command Line**
```bash
# Open Command Prompt or PowerShell
mysql -u root -p

# In MySQL prompt, run:
CREATE DATABASE job_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

**Option B: Using phpMyAdmin**
1. Open: http://localhost/phpmyadmin
2. Click "New" → Database name: `job_portal` → Create

### Step 3: Configure Laravel

**Run the setup script:**
```bash
cd job-portal-api
setup-database.bat
```

**Or manually:**
```bash
# 1. Create .env from template
copy env.template .env

# 2. Generate app key
php artisan key:generate

# 3. Edit .env file and set database credentials:
# DB_DATABASE=job_portal
# DB_USERNAME=root
# DB_PASSWORD= (leave empty if no password)

# 4. Run migrations
php artisan migrate

# 5. Create storage link
php artisan storage:link
```

### Step 4: Test Connection
```bash
php artisan db:show
```

### Step 5: Start Server
```bash
php artisan serve
```

API will be available at: **http://localhost:8000**

---

## 🐧 Fast Setup (Linux/Mac)

### Step 1: Install MySQL
```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install mysql-server

# Mac (Homebrew)
brew install mysql
brew services start mysql
```

### Step 2: Create Database
```bash
mysql -u root -p

# In MySQL prompt:
CREATE DATABASE job_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Step 3: Configure Laravel
```bash
cd job-portal-api

# Make script executable
chmod +x setup-database.sh

# Run setup script
./setup-database.sh

# Or manually:
cp env.template .env
php artisan key:generate

# Edit .env file:
# DB_DATABASE=job_portal
# DB_USERNAME=root
# DB_PASSWORD=your_password

php artisan migrate
php artisan storage:link
```

### Step 4: Test & Start
```bash
php artisan db:show
php artisan serve
```

---

## 📝 .env File Configuration

After creating `.env` from `env.template`, make sure these values are correct:

```env
# Database Configuration
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=job_portal
DB_USERNAME=root
DB_PASSWORD=

# OpenAI API (Required for AI features)
OPENAI_API_KEY=your_openai_api_key_here

# Frontend URL (Required for CORS)
FRONTEND_URL=http://localhost:3000
```

---

## ✅ Verify Setup

```bash
# 1. Check Laravel version
php artisan --version

# 2. Check database connection
php artisan db:show

# 3. Check migrations status
php artisan migrate:status

# 4. Clear cache
php artisan config:clear
php artisan cache:clear
```

---

## 🔧 Troubleshooting

### MySQL not running?
- **Windows (XAMPP)**: Start MySQL from XAMPP Control Panel
- **Linux**: `sudo systemctl start mysql`
- **Mac**: `brew services start mysql`

### Connection refused?
- Check if MySQL is running on port 3306
- Try `DB_HOST=localhost` instead of `127.0.0.1`

### Access denied?
- Verify username/password in `.env`
- Try: `mysql -u root -p` to test login

### Database doesn't exist?
- Make sure you created it: `CREATE DATABASE job_portal;`

---

## 📚 Detailed Guide

For more detailed instructions, see: **[DATABASE_SETUP.md](DATABASE_SETUP.md)**

---

## 🎯 Next Steps

1. ✅ Database setup complete
2. ⏭️ Configure OpenAI API key in `.env`
3. ⏭️ Start Laravel server: `php artisan serve`
4. ⏭️ Test API endpoints
5. ⏭️ Connect frontend application

---

**Need Help?** Check the full guide in `DATABASE_SETUP.md` or Laravel logs in `storage/logs/laravel.log`.
