<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;

class CVParserService
{
    private $openaiApiKey;
    private $openaiUrl = 'https://api.openai.com/v1/chat/completions';

    public function __construct()
    {
        $this->openaiApiKey = config('services.openai.api_key') ?? env('OPENAI_API_KEY');
    }

    public function parseCV(string $filePath, string $originalName): array
    {
        try {
            // Read file content
            $fileContent = Storage::get($filePath);
            $extension = pathinfo($originalName, PATHINFO_EXTENSION);
            
            // Convert file to text (basic implementation)
            // In production, use libraries like Smalot\PdfParser for PDF or PhpOffice\PhpWord for DOCX
            $textContent = $this->extractTextFromFile($fileContent, $extension);

            // Use OpenAI to parse CV
            $prompt = "Extract the following information from this CV/resume in JSON format:
            {
                \"name\": \"candidate name\",
                \"email\": \"email address\",
                \"phone\": \"phone number\",
                \"skills\": [\"skill1\", \"skill2\", ...],
                \"experience\": \"work experience summary\",
                \"education\": \"education summary\",
                \"years_of_experience\": number,
                \"languages\": [\"language1\", ...]
            }
            
            CV Content:
            {$textContent}";

            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->openaiApiKey,
                'Content-Type' => 'application/json',
            ])->post($this->openaiUrl, [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    [
                        'role' => 'system',
                        'content' => 'You are an expert CV parser. Extract structured information from CVs and return valid JSON only.'
                    ],
                    [
                        'role' => 'user',
                        'content' => $prompt
                    ]
                ],
                'temperature' => 0.3,
                'max_tokens' => 2000,
            ]);

            if ($response->successful()) {
                $content = $response->json()['choices'][0]['message']['content'] ?? '';
                $parsedData = json_decode($content, true);
                
                if (json_last_error() === JSON_ERROR_NONE) {
                    return [
                        'success' => true,
                        'data' => $parsedData
                    ];
                }
            }

            return [
                'success' => false,
                'error' => 'Failed to parse CV with AI. Using fallback extraction.',
                'data' => $this->fallbackExtraction($textContent)
            ];
        } catch (\Exception $e) {
            return [
                'success' => false,
                'error' => $e->getMessage(),
                'data' => []
            ];
        }
    }

    private function extractTextFromFile(string $content, string $extension): string
    {
        // Basic text extraction
        // In production, implement proper PDF/DOCX parsing
        if ($extension === 'txt') {
            return $content;
        }
        
        // Fallback: try to extract readable text
        return strip_tags($content);
    }

    private function fallbackExtraction(string $text): array
    {
        // Basic regex-based extraction as fallback
        $email = preg_match('/[\w\.-]+@[\w\.-]+\.\w+/', $text, $matches) ? $matches[0] : '';
        $phone = preg_match('/\+?[\d\s\-\(\)]{10,}/', $text, $matches) ? $matches[0] : '';
        
        // Extract potential skills (common tech skills)
        $commonSkills = ['PHP', 'JavaScript', 'Python', 'Java', 'React', 'Laravel', 'Node.js', 'MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'Docker', 'AWS', 'Linux'];
        $foundSkills = [];
        foreach ($commonSkills as $skill) {
            if (stripos($text, $skill) !== false) {
                $foundSkills[] = $skill;
            }
        }

        return [
            'name' => '',
            'email' => $email,
            'phone' => $phone,
            'skills' => $foundSkills,
            'experience' => substr($text, 0, 500),
            'education' => '',
            'years_of_experience' => 0,
            'languages' => []
        ];
    }
}
