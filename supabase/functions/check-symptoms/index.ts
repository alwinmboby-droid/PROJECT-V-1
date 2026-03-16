import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface Disease {
  id: string;
  name: string;
  symptoms: string[];
  advice: string;
}

interface EmergencyCondition {
  symptom_combination: string[];
  warning_message: string;
}

interface MatchResult {
  name: string;
  matchScore: number;
  advice: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { symptoms } = await req.json();

    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      return new Response(
        JSON.stringify({ error: "Please provide an array of symptoms" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const normalizedSymptoms = symptoms.map((s: string) => s.toLowerCase().trim());

    const { data: emergencyConditions, error: emergencyError } = await supabase
      .from("emergency_conditions")
      .select("*");

    if (emergencyError) throw emergencyError;

    let emergencyWarning = null;
    for (const condition of emergencyConditions as EmergencyCondition[]) {
      const hasAllSymptoms = condition.symptom_combination.every((symptom) =>
        normalizedSymptoms.includes(symptom.toLowerCase())
      );
      if (hasAllSymptoms) {
        emergencyWarning = condition.warning_message;
        break;
      }
    }

    const { data: diseases, error: diseasesError } = await supabase
      .from("diseases")
      .select("*");

    if (diseasesError) throw diseasesError;

    const results: MatchResult[] = [];

    for (const disease of diseases as Disease[]) {
      const diseaseSymptoms = disease.symptoms.map((s) => s.toLowerCase());
      const matchingSymptoms = normalizedSymptoms.filter((symptom) =>
        diseaseSymptoms.includes(symptom)
      );

      if (matchingSymptoms.length > 0) {
        const score = Math.round(
          (matchingSymptoms.length / diseaseSymptoms.length) * 100
        );
        results.push({
          name: disease.name,
          matchScore: score,
          advice: disease.advice,
        });
      }
    }

    results.sort((a, b) => b.matchScore - a.matchScore);

    return new Response(
      JSON.stringify({
        results: results.slice(0, 5),
        emergencyWarning,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
