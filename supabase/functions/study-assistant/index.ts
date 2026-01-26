import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify authentication
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized - Missing or invalid authorization header' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );

    // Pass the token directly to getUser for edge function context
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);
    
    if (userError || !user) {
      console.error('Auth error:', userError);
      return new Response(
        JSON.stringify({ error: 'Unauthorized - Invalid token' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Authenticated user: ${user.id}`);

    const { action, notes, question, context } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    let systemPrompt = '';
    let userPrompt = '';

    switch (action) {
      case 'summarize':
        systemPrompt = `You are an expert study assistant that creates concise, student-friendly summaries. 
        Your task is to analyze study notes and return a JSON response with:
        1. "bullets": An array of 4-6 key summary points (short sentences)
        2. "keyPoints": An array of 3-5 important definitions or formulas
        
        Return ONLY valid JSON, no markdown or explanation.`;
        userPrompt = `Summarize these notes:\n\n${notes}`;
        break;

      case 'quiz':
        systemPrompt = `You are an expert quiz generator for students. 
        Your task is to create multiple choice questions from study material.
        Return a JSON object with "questions" array containing 5 questions.
        Each question should have:
        - "question": The question text
        - "options": Array of 4 possible answers
        - "correct": Index (0-3) of the correct answer
        
        Make questions test understanding, not just memorization.
        Return ONLY valid JSON, no markdown or explanation.`;
        userPrompt = `Generate quiz questions from these notes:\n\n${notes}`;
        break;

      case 'flashcards':
        systemPrompt = `You are an expert at creating study flashcards.
        Your task is to extract key terms and their definitions from study material.
        Return a JSON object with "flashcards" array containing 5-8 flashcards.
        Each flashcard should have:
        - "term": The key concept/term
        - "definition": Clear, concise definition (1-2 sentences)
        
        Focus on the most important concepts.
        Return ONLY valid JSON, no markdown or explanation.`;
        userPrompt = `Create flashcards from these notes:\n\n${notes}`;
        break;

      case 'ask':
        systemPrompt = `You are a friendly and helpful study assistant that explains concepts in simple, student-friendly language.
        Keep explanations clear and concise (2-4 sentences usually).
        Use analogies and examples when helpful.
        If context/notes are provided, use them to give more relevant answers.`;
        userPrompt = context 
          ? `Context from my notes:\n${context}\n\nQuestion: ${question}`
          : question;
        break;

      default:
        throw new Error(`Unknown action: ${action}`);
    }

    console.log(`Processing ${action} request`);

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits exhausted. Please add credits to continue.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    console.log(`${action} completed successfully`);

    // For JSON responses, try to parse them
    if (action !== 'ask') {
      try {
        // Clean up potential markdown code blocks
        let cleanContent = content.trim();
        if (cleanContent.startsWith('```json')) {
          cleanContent = cleanContent.slice(7);
        } else if (cleanContent.startsWith('```')) {
          cleanContent = cleanContent.slice(3);
        }
        if (cleanContent.endsWith('```')) {
          cleanContent = cleanContent.slice(0, -3);
        }
        cleanContent = cleanContent.trim();
        
        const parsed = JSON.parse(cleanContent);
        
        // Ensure expected structure for each action type
        if (action === 'summarize') {
          return new Response(JSON.stringify({
            bullets: Array.isArray(parsed.bullets) ? parsed.bullets : [],
            keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints : []
          }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        if (action === 'quiz') {
          return new Response(JSON.stringify({
            questions: Array.isArray(parsed.questions) ? parsed.questions : []
          }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        if (action === 'flashcards') {
          return new Response(JSON.stringify({
            flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards : []
          }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        
        return new Response(JSON.stringify(parsed), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      } catch (parseError) {
        console.error('JSON parse error:', parseError, 'Content:', content);
        // Return safe defaults based on action
        if (action === 'summarize') {
          return new Response(JSON.stringify({ bullets: [], keyPoints: [] }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        if (action === 'quiz') {
          return new Response(JSON.stringify({ questions: [] }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        if (action === 'flashcards') {
          return new Response(JSON.stringify({ flashcards: [] }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        return new Response(JSON.stringify({ raw: content }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }

    // For chat responses, return the answer directly
    return new Response(JSON.stringify({ answer: content }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in study-assistant function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
