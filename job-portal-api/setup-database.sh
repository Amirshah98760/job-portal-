#!/bin/bash

echo "========================================"
echo "Laravel Job Portal - Database Setup"
echo "========================================"
echo ""

echo "Step 1: Checking if .env file exists..."
if [ ! -f .env ]; then
    echo ".env file not found. Creating from template..."
    cp env.template .env
    echo ".env file created!"
else
    echo ".env file already exists."
fi
echo ""

echo "Step 2: Generating application key..."
php artisan key:generate
echo ""

echo "Step 3: Clearing configuration cache..."
php artisan config:clear
echo ""

echo "Step 4: Testing database connection..."
php artisan db:show
echo ""

echo "Step 5: Running database migrations..."
php artisan migrate
echo ""

echo "Step 6: Creating storage link..."
php artisan storage:link
echo ""

echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Make sure MySQL is running"
echo "2. Create database 'job_portal' in MySQL"
echo "3. Update DB credentials in .env file"
echo "4. Run this script again or run: php artisan migrate"
echo ""
