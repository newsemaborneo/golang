export interface RunResult {
  success: boolean;
  output: string;
  error?: string;
  isOfflineFallback?: boolean;
}

export async function runGoCode(code: string): Promise<RunResult> {
  try {
    const response = await fetch('/api/run-go', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return {
      success: Boolean(data.success),
      output: data.output || '',
      error: data.error,
    };
  } catch {
    // Offline / network fallback: simple fmt.Println & syntax check
    if (!code.includes('package main') || !code.includes('func main()')) {
      return {
        success: false,
        output: '',
        error: 'Mode Offline: Pastikan kode memiliki "package main" dan "func main()".',
        isOfflineFallback: true,
      };
    }

    const printMatches = [...code.matchAll(/fmt\.Println\((.*?)\)/g)];
    const simulatedOut = printMatches
      .map((m) => m[1].replace(/["`]/g, ''))
      .join('\n');

    return {
      success: true,
      output: simulatedOut || '(Mode Offline: Kode valid secara struktur dasar)',
      isOfflineFallback: true,
    };
  }
}

export interface AiReviewResult {
  usedAi: boolean;
  passed: boolean;
  feedback: string;
}

export async function reviewGoCodeWithAI(params: {
  code: string;
  prompt: string;
  output: string;
  error?: string;
}): Promise<AiReviewResult> {
  try {
    const apiKey = localStorage.getItem('gopherquest_gemini_key') || '';
    const res = await fetch('/api/review-go', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...params, apiKey }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return { usedAi: false, passed: false, feedback: 'AI reviewer tidak tersedia.' };
  }
}
