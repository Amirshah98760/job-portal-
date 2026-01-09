<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Job;
use App\Models\Employer;
use App\Models\AdminAction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function getUsers(Request $request)
    {
        $perPage = $request->get('per_page', 15);
        $role = $request->get('role');
        $search = $request->get('search');

        $query = User::query();

        if ($role) {
            $query->where('role', $role);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->with(['jobSeeker', 'employer'])
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);

        return response()->json($users);
    }

    public function approveEmployer(Request $request, $id)
    {
        // $id is the user_id, find employer by user_id
        $employer = Employer::where('user_id', $id)->firstOrFail();
        $employer->update(['approved' => true]);

        AdminAction::create([
            'admin_id' => $request->user()->id,
            'action_type' => 'approve_company',
            'target_id' => $id,
            'target_type' => 'employer',
            'description' => "Approved company: {$employer->company_name}",
        ]);

        return response()->json([
            'message' => 'Employer approved successfully',
            'employer' => $employer,
        ]);
    }

    public function deleteUser(Request $request, $id)
    {
        $user = User::findOrFail($id);

        // Prevent self-deletion
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'You cannot delete your own account'], 403);
        }

        AdminAction::create([
            'admin_id' => $request->user()->id,
            'action_type' => 'delete_user',
            'target_id' => $id,
            'target_type' => 'user',
            'description' => "Deleted user: {$user->name} ({$user->email})",
        ]);

        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully',
        ]);
    }

    public function getJobs(Request $request)
    {
        $perPage = $request->get('per_page', 15);
        $status = $request->get('status');
        $search = $request->get('search');

        $query = Job::with(['employer.user']);

        if ($status) {
            $query->where('status', $status);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $jobs = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($jobs);
    }

    public function deleteJob(Request $request, $id)
    {
        $job = Job::findOrFail($id);

        AdminAction::create([
            'admin_id' => $request->user()->id,
            'action_type' => 'delete_job',
            'target_id' => $id,
            'target_type' => 'job',
            'description' => "Deleted job: {$job->title}",
        ]);

        $job->delete();

        return response()->json([
            'message' => 'Job deleted successfully',
        ]);
    }

    public function getStatistics(Request $request)
    {
        $stats = [
            'total_users' => User::count(),
            'job_seekers' => User::where('role', 'job_seeker')->count(),
            'employers' => User::where('role', 'employer')->count(),
            'total_jobs' => Job::count(),
            'active_jobs' => Job::where('status', 'active')->count(),
            'total_applications' => DB::table('applications')->count(),
            'pending_applications' => DB::table('applications')->where('status', 'pending')->count(),
            'pending_employer_approvals' => Employer::where('approved', false)->count(),
        ];

        return response()->json($stats);
    }
}
