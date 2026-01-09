<?php

namespace App\Http\Controllers;

use App\Models\Job;
use App\Models\Employer;
use App\Models\Application;
use App\Services\CandidateRankingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EmployerController extends Controller
{
    public function updateCompanyProfile(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_name' => 'required|string|max:255',
            'company_description' => 'nullable|string',
            'website' => 'nullable|url',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $employer = $request->user()->employer;

        if (!$employer) {
            return response()->json(['message' => 'Employer profile not found'], 404);
        }

        $employer->update($request->only([
            'company_name',
            'company_description',
            'website',
        ]));

        return response()->json([
            'message' => 'Company profile updated successfully',
            'employer' => $employer,
        ]);
    }

    public function createJob(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'required_skills' => 'required|array|min:1',
            'required_skills.*' => 'string',
            'location' => 'required|string|max:255',
            'job_type' => 'required|in:full-time,part-time,contract,remote',
            'salary_min' => 'nullable|numeric|min:0',
            'salary_max' => 'nullable|numeric|min:0|gte:salary_min',
            'status' => 'nullable|in:active,closed,draft',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $employer = $request->user()->employer;

        if (!$employer) {
            return response()->json(['message' => 'Employer profile not found'], 404);
        }

        if (!$employer->approved) {
            return response()->json(['message' => 'Your company profile must be approved before posting jobs'], 403);
        }

        $job = Job::create([
            'employer_id' => $employer->id,
            'title' => $request->title,
            'description' => $request->description,
            'required_skills' => $request->required_skills,
            'location' => $request->location,
            'job_type' => $request->job_type,
            'salary_min' => $request->salary_min,
            'salary_max' => $request->salary_max,
            'status' => $request->status ?? 'active',
        ]);

        return response()->json([
            'message' => 'Job created successfully',
            'job' => $job,
        ], 201);
    }

    public function updateJob(Request $request, $id)
    {
        $employer = $request->user()->employer;
        $job = Job::where('employer_id', $employer->id)->findOrFail($id);

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'required_skills' => 'sometimes|required|array|min:1',
            'location' => 'sometimes|required|string|max:255',
            'job_type' => 'sometimes|required|in:full-time,part-time,contract,remote',
            'salary_min' => 'nullable|numeric|min:0',
            'salary_max' => 'nullable|numeric|min:0',
            'status' => 'sometimes|required|in:active,closed,draft',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $job->update($request->only([
            'title',
            'description',
            'required_skills',
            'location',
            'job_type',
            'salary_min',
            'salary_max',
            'status',
        ]));

        return response()->json([
            'message' => 'Job updated successfully',
            'job' => $job,
        ]);
    }

    public function deleteJob(Request $request, $id)
    {
        $employer = $request->user()->employer;
        $job = Job::where('employer_id', $employer->id)->findOrFail($id);

        $job->delete();

        return response()->json([
            'message' => 'Job deleted successfully',
        ]);
    }

    public function getApplicants(Request $request, $jobId)
    {
        $employer = $request->user()->employer;
        $job = Job::where('employer_id', $employer->id)->findOrFail($jobId);

        $candidateRankingService = app(CandidateRankingService::class);
        $rankedApplicants = $candidateRankingService->rankApplicants($job);

        $formattedApplicants = array_map(function ($item) {
            return [
                'application' => $item['application']->load('jobSeeker.user'),
                'match_score' => $item['score'],
            ];
        }, $rankedApplicants);

        return response()->json([
            'applicants' => $formattedApplicants,
        ]);
    }

    public function getJobs(Request $request)
    {
        $employer = $request->user()->employer;
        $jobs = Job::where('employer_id', $employer->id)
            ->withCount('applications')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'jobs' => $jobs,
        ]);
    }
}
