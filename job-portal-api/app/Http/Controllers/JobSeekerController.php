<?php

namespace App\Http\Controllers;

use App\Models\JobSeeker;
use App\Models\Application;
use App\Services\CVParserService;
use App\Services\JobMatchingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class JobSeekerController extends Controller
{
    protected $cvParserService;
    protected $jobMatchingService;

    public function __construct(CVParserService $cvParserService, JobMatchingService $jobMatchingService)
    {
        $this->cvParserService = $cvParserService;
        $this->jobMatchingService = $jobMatchingService;
    }

    public function uploadCV(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'cv' => 'required|file|mimes:pdf,doc,docx,txt|max:10240',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $jobSeeker = $request->user()->jobSeeker;

        if (!$jobSeeker) {
            return response()->json(['message' => 'Job seeker profile not found'], 404);
        }

        // Delete old CV if exists
        if ($jobSeeker->cv_path && Storage::exists($jobSeeker->cv_path)) {
            Storage::delete($jobSeeker->cv_path);
        }

        // Store new CV
        $file = $request->file('cv');
        $path = $file->store('cvs', 'public');
        
        // Parse CV with AI
        $parseResult = $this->cvParserService->parseCV($path, $file->getClientOriginalName());

        // Update job seeker profile
        $updateData = [
            'cv_path' => $path,
        ];

        if ($parseResult['success'] && isset($parseResult['data'])) {
            $parsedData = $parseResult['data'];
            $updateData['parsed_data'] = $parsedData;
            $updateData['skills'] = $parsedData['skills'] ?? [];
            $updateData['experience'] = $parsedData['experience'] ?? '';
            $updateData['education'] = $parsedData['education'] ?? '';
        }

        $jobSeeker->update($updateData);

        return response()->json([
            'message' => 'CV uploaded and parsed successfully',
            'cv_path' => $path,
            'parsed_data' => $parseResult['data'] ?? null,
            'parsing_success' => $parseResult['success'],
        ]);
    }

    public function getRecommendedJobs(Request $request)
    {
        $jobSeeker = $request->user()->jobSeeker;

        if (!$jobSeeker) {
            return response()->json(['message' => 'Job seeker profile not found'], 404);
        }

        $recommendedJobs = $this->jobMatchingService->getRecommendedJobs($jobSeeker, 20);

        $formattedJobs = array_map(function ($item) {
            return [
                'job' => $item['job']->load('employer'),
                'match_score' => $item['score'],
            ];
        }, $recommendedJobs);

        return response()->json([
            'jobs' => $formattedJobs,
        ]);
    }

    public function applyForJob(Request $request, $jobId)
    {
        $jobSeeker = $request->user()->jobSeeker;

        if (!$jobSeeker) {
            return response()->json(['message' => 'Job seeker profile not found'], 404);
        }

        // Check if already applied
        $existingApplication = Application::where('job_id', $jobId)
            ->where('job_seeker_id', $jobSeeker->id)
            ->first();

        if ($existingApplication) {
            return response()->json(['message' => 'You have already applied for this job'], 409);
        }

        // Create application
        $application = Application::create([
            'job_id' => $jobId,
            'job_seeker_id' => $jobSeeker->id,
            'status' => 'pending',
        ]);

        // Calculate AI score (can be done asynchronously in production)
        // For now, we'll calculate it immediately
        $job = $application->job;
        $candidateRankingService = app(\App\Services\CandidateRankingService::class);
        $score = $candidateRankingService->calculateApplicantScore($jobSeeker, $job);
        $application->update(['ai_score' => $score]);

        return response()->json([
            'message' => 'Application submitted successfully',
            'application' => $application->load('job.employer'),
            'ai_score' => $score,
        ], 201);
    }

    public function getApplications(Request $request)
    {
        $jobSeeker = $request->user()->jobSeeker;

        if (!$jobSeeker) {
            return response()->json(['message' => 'Job seeker profile not found'], 404);
        }

        $applications = Application::where('job_seeker_id', $jobSeeker->id)
            ->with(['job.employer'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'applications' => $applications,
        ]);
    }
}
