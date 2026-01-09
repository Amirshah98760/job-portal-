<?php

namespace App\Services;

use App\Models\Job;
use App\Models\JobSeeker;
use Illuminate\Support\Facades\Http;

class JobMatchingService
{
    private $openaiApiKey;
    private $openaiUrl = 'https://api.openai.com/v1/chat/completions';

    public function __construct()
    {
        $this->openaiApiKey = config('services.openai.api_key') ?? env('OPENAI_API_KEY');
    }

    public function getRecommendedJobs(JobSeeker $jobSeeker, int $limit = 10): array
    {
        $candidateSkills = $jobSeeker->skills ?? [];
        $jobs = Job::where('status', 'active')
            ->with('employer')
            ->get();

        $scoredJobs = [];

        foreach ($jobs as $job) {
            $score = $this->calculateMatchScore($candidateSkills, $job->required_skills ?? [], $jobSeeker, $job);
            
            if ($score > 0) {
                $scoredJobs[] = [
                    'job' => $job,
                    'score' => $score
                ];
            }
        }

        // Sort by score descending
        usort($scoredJobs, fn($a, $b) => $b['score'] <=> $a['score']);

        return array_slice($scoredJobs, 0, $limit);
    }

    private function calculateMatchScore(array $candidateSkills, array $requiredSkills, JobSeeker $jobSeeker, Job $job): float
    {
        if (empty($requiredSkills)) {
            return 50; // Default score if no skills specified
        }

        // Basic skill matching (exact match)
        $matchedSkills = array_intersect(
            array_map('strtolower', $candidateSkills),
            array_map('strtolower', $requiredSkills)
        );
        
        $skillMatchRatio = count($requiredSkills) > 0 
            ? (count($matchedSkills) / count($requiredSkills)) * 100 
            : 0;

        // Enhanced matching with OpenAI for semantic similarity
        if (!empty($this->openaiApiKey) && $this->openaiApiKey !== 'your_openai_key_here') {
            $semanticScore = $this->getSemanticMatchScore($candidateSkills, $requiredSkills);
            $skillMatchRatio = ($skillMatchRatio * 0.6) + ($semanticScore * 0.4);
        }

        // Additional factors
        $experienceBonus = 0;
        if ($jobSeeker->parsed_data && isset($jobSeeker->parsed_data['years_of_experience'])) {
            $years = $jobSeeker->parsed_data['years_of_experience'];
            $experienceBonus = min($years * 2, 20); // Max 20 points
        }

        $finalScore = min($skillMatchRatio + $experienceBonus, 100);
        
        return round($finalScore, 2);
    }

    private function getSemanticMatchScore(array $candidateSkills, array $requiredSkills): float
    {
        try {
            $prompt = "Compare these two skill sets and calculate a match percentage (0-100):
            
            Candidate Skills: " . implode(', ', $candidateSkills) . "
            Required Skills: " . implode(', ', $requiredSkills) . "
            
            Consider semantic similarity (e.g., 'JS' matches 'JavaScript', 'React.js' matches 'React').
            Return only a number between 0 and 100.";

            $response = Http::timeout(10)->withHeaders([
                'Authorization' => 'Bearer ' . $this->openaiApiKey,
                'Content-Type' => 'application/json',
            ])->post($this->openaiUrl, [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    [
                        'role' => 'system',
                        'content' => 'You are a skill matching expert. Return only a number between 0 and 100 representing match percentage.'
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
            // Fallback to basic matching if AI fails
        }

        return 0;
    }
}
