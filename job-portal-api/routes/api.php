<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\JobSeekerController;
use App\Http\Controllers\EmployerController;
use App\Http\Controllers\AdminController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Authentication
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Job Seeker routes
    Route::middleware('role:job_seeker')->prefix('jobseeker')->group(function () {
        Route::post('/cv/upload', [JobSeekerController::class, 'uploadCV']);
        Route::get('/jobs/recommended', [JobSeekerController::class, 'getRecommendedJobs']);
        Route::post('/jobs/{id}/apply', [JobSeekerController::class, 'applyForJob']);
        Route::get('/applications', [JobSeekerController::class, 'getApplications']);
    });

    // Employer routes
    Route::middleware('role:employer')->prefix('employer')->group(function () {
        Route::post('/company/profile', [EmployerController::class, 'updateCompanyProfile']);
        Route::get('/jobs', [EmployerController::class, 'getJobs']);
        Route::post('/jobs', [EmployerController::class, 'createJob']);
        Route::put('/jobs/{id}', [EmployerController::class, 'updateJob']);
        Route::delete('/jobs/{id}', [EmployerController::class, 'deleteJob']);
        Route::get('/jobs/{id}/applicants', [EmployerController::class, 'getApplicants']);
    });

    // Admin routes
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/users', [AdminController::class, 'getUsers']);
        Route::put('/users/{id}/approve', [AdminController::class, 'approveEmployer']);
        Route::delete('/users/{id}', [AdminController::class, 'deleteUser']);
        Route::get('/jobs', [AdminController::class, 'getJobs']);
        Route::delete('/jobs/{id}', [AdminController::class, 'deleteJob']);
        Route::get('/statistics', [AdminController::class, 'getStatistics']);
    });
});
