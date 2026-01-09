# Database Setup Summary - Quick Reference

## 📋 Step-by-Step Database Setup for Laravel Job Portal API

### ✅ Checklist

- [ ] MySQL installed and running
- [ ] Database created (`job_portal`)
- [ ] `.env` file configured
- [ ] Application key generated
- [ ] Migrations run successfully
- [ ] Storage link created
- [ ] Server started and tested

---

## 🎯 Quick Commands (Copy & Paste)

### 1. Create Database (MySQL Command Line)

```sql
mysql -u root -p

CREATE DATABASE job_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### 2. Configure Laravel Environment

**Windows:**
```powershell
cd job-portal-api
copy env.template .env
php artisan key:generate
```

**Linux/Mac:**
```bash
cd job-portal-api
cp env.template .env
php artisan key:generate
```

### 3. Edit .env File

Open `job-portal-api/.env` and set:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=job_portal
DB_USERNAME=root
DB_PASSWORD=
```

**Note:** Leave `DB_PASSWORD` empty if using XAMPP default, or enter your MySQL password.

### 4. Run Migrations

```bash
php artisan migrate
```

### 5. Create Storage Link

```bash
php artisan storage:link
```

### 6. Test Connection

```bash
php artisan db:show
```

### 7. Start Server

```bash
php artisan serve
```

**API URL:** http://localhost:8000

---

## 🔧 Automated Setup (Windows)

If you're on Windows, you can use the automated script:

```powershell
cd job-portal-api
.\setup-database.bat
```

This script will:
1. ✅ Create `.env` from template
2. ✅ Generate application key
3. ✅ Clear config cache
4. ✅ Test database connection
5. ✅ Run migrations
6. ✅ Create storage link

---

## 🔧 Automated Setup (Linux/Mac)

```bash
cd job-portal-api
chmod +x setup-database.sh
./setup-database.sh
```

---

## 📚 Full Documentation

For detailed instructions and troubleshooting, see:

- **Quick Guide:** `job-portal-api/QUICK_SETUP.md`
- **Complete Guide:** `job-portal-api/DATABASE_SETUP.md`

---

## 🆘 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| **MySQL not running** | Start MySQL service (XAMPP/Service Manager) |
| **Connection refused** | Change `DB_HOST` to `localhost` or check port |
| **Access denied** | Verify username/password in `.env` |
| **Database doesn't exist** | Create database: `CREATE DATABASE job_portal;` |
| **PDO not found** | Install PHP MySQL extension |

---

## ✨ Verification Commands

After setup, verify everything works:

```bash
# Check Laravel version
php artisan --version

# Check database connection
php artisan db:show

# Check migration status
php artisan migrate:status

# Clear all caches
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
```

---

## 🎉 Next Steps

1. ✅ Database setup complete
2. ⏭️ Add OpenAI API key to `.env`: `OPENAI_API_KEY=your_key`
3. ⏭️ Configure frontend URL: `FRONTEND_URL=http://localhost:3000`
4. ⏭️ Start backend server: `php artisan serve`
5. ⏭️ Test API endpoints with Postman or browser
6. ⏭️ Start frontend application

---

## 📖 Files Created

- ✅ `job-portal-api/DATABASE_SETUP.md` - Complete detailed guide
- ✅ `job-portal-api/QUICK_SETUP.md` - Quick reference guide
- ✅ `job-portal-api/env.template` - Environment template file
- ✅ `job-portal-api/setup-database.bat` - Windows setup script
- ✅ `job-portal-api/setup-database.sh` - Linux/Mac setup script

---

**Ready to go!** Follow the steps above to set up your database. For detailed help, check the full guides in the `job-portal-api` folder.
