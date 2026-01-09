<?php

namespace App\Services;

use App\Models\Job;
use App\Models\Application;
use Illuminate\Support\Facades\Http;

class CandidateRankingService
{
    private $openaiApiKey;
    private $openaiUrl = 'https://api.openai.com/v1/chat/completions';

    public function __construct()
    {
        $this->openaiApiKey = config('services.openai.api_key') ?? env('OPENAI_API_KEY');
    }

    public function rankApplicants(Job $job): array
    {
        $applications = Application::where('job_id', $job->id)
            ->with(['jobSeeker.user', 'jobSeeker'])
            ->get();

        $rankedApplicants = [];

        foreach ($applications as $application) {
            $score = $this->calculateApplicantScore($application->jobSeeker, $job);
            
            // Update AI score in database
            $application->update(['ai_score' => $score]);

            $rankedApplicants[] = [
                'application' => $application,
                'score' => $score
            ];
        }

        // Sort by score descending
        usort($rankedApplicants, fn($a, $b) => $b['score'] <=> $a['score']);

        return $rankedApplicants;
    }

    public function calculateApplicantScore($jobSeeker, Job $job): float
    {
        $candidateSkills = $jobSeeker->skills ?? [];
        $requiredSkills = $job->required_skills ?? [];

        if (empty($requiredSkills)) {
            return 50;
        }

        // Basic skill matching
        $matchedSkills = array_intersect(
            array_map('strtolower', $candidateSkills),
            array_map('strtolower', $requiredSkills)
        );
        
        $skillMatchRatio = count($requiredSkills) > 0 
            ? (count($matchedSkills) / count($requiredSkills)) * 100 
            : 0;

        // Enhanced matching with OpenAI
        if (!empty($this->openaiApiKey) && $this->openaiApiKey !== 'your_openai_key_here') {
            $semanticScore = $this->getSemanticMatchScore($candidateSkills, $requiredSkills, $jobSeeker, $job);
            $skillMatchRatio = ($skillMatchRatio * 0.5) + ($semanticScore * 0.5);
        }

        // Experience bonus
        $experienceBonus = 0;
        if ($jobSeeker->parsed_data && isset($jobSeeker->parsed_data['years_of_experience'])) {
            $years = $jobSeeker->parsed_data['years_of_experience'];
            $experienceBonus = min($years * 2, 25);
        }

        // Education bonus (basic)
        $educationBonus = !empty($jobSeeker->education) ? 10 : 0;

        $finalScore = min($skillMatchRatio + $experienceBonus + $educationBonus, 100);
        
        return round($finalScore, 2);
    }

    private function getSemanticMatchScore(array $candidateSkills, array $requiredSkills, $jobSeeker, Job $job): float
    {
        try {
            $candidateProfile = [
                'skills' => $candidateSkills,
                'experience' => $jobSeeker->experience ?? '',
                'education' => $jobSeeker->education ?? '',
            ];

            $prompt = "Evaluate how well this candidate matches the job requirements on a scale of 0-100.
            
            Candidate:
            Skills: " . implode(', ', $candidateSkills) . "
            Experience: " . substr($candidateProfile['experience'], 0, 200) . "
            Education: " . substr($candidateProfile['education'], 0, 200) . "
            
            Job Requirements:
            Title: {$job->title}
            Required Skills: " . implode(', ', $requiredSkills) . "
            Description: " . substr($job->description, 0, 300) . "
            
            Consider overall fit, not just exact skill matches. Return only a number.";

            $response = Http::timeout(10)->withHeaders([
                'Authorization' => 'Bearer ' . $this->openaiApiKey,
                'Content-Type' => 'application/json',
            ])->post($this->openaiUrl, [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    [
                        'role' => 'system',
                        'content' => 'You are a recruitment expert. Analyze candidate-job fit and return only a number between 0 and 100.'
                    ],
                    [
                        'role' => 'user',
                        'content' => $prompt
                    ]
                ],
                'temperature' => 0.3,
                'max_tokens' => 50,
            ]);

            if ($response->successful()) {
                $content = trim($response->json()['choices'][0]['message']['content'] ?? '');
                $score = (float) preg_replace('/[^0-9.]/', '', $content);
                return min(max($score, 0), 100);
            }
        } catch (\Exception $e) {
            // Fallback to basic matching
        }

        return 0;
    }
}
