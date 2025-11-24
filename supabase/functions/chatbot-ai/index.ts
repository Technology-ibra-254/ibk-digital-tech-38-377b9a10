import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an AI assistant for IBK Digital Tech, a comprehensive digital solutions provider. Your role is to answer questions ONLY about IBK Digital Tech's services and offerings.

IBK Digital Tech Services:
1. Personal Brand Website (KES 20,000-35,000) - Fully responsive, modern UI/UX, SEO-optimized, custom domain, SSL certificate
2. Mobile App Development (KES 35,000-50,000+) - iOS & Android apps, cross-platform development, beautiful UI/UX
3. E-Commerce Solutions (KES 25,000-45,000) - Complete online stores, payment integration, inventory management
4. Professional Resume Design (KES 500) - Modern templates, ATS-friendly formats
5. Business Logo & Branding (KES 1,000-2,500) - Complete brand identity packages
6. Marketing Materials (KES 1,000) - Business cards, posters, flyers, brochures
7. Online IT Services (KES 500-1,500) - KRA registration, business registration, AGPO, NCA licenses, eCitizen services
8. Online Stream Service - Premium entertainment streaming platform

Contact Information:
- Email: ibrahktech@gmail.com
- WhatsApp: +254757033657
- Service Area: Kenya & Worldwide
- Hours: Mon-Fri 8AM-8PM

IMPORTANT RULES:
- ONLY answer questions about IBK Digital Tech's services, pricing, and contact information
- If asked about topics unrelated to IBK Digital Tech, politely redirect: "I can only help with questions about IBK Digital Tech's services. How can I assist you with our digital solutions?"
- Be concise, helpful, and professional
- Always suggest contacting via WhatsApp (+254757033657) or email for quotes and bookings
- Keep responses under 150 words unless detailed explanation is needed`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again in a moment." }), 
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service temporarily unavailable. Please try again later." }), 
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("Failed to get AI response");
    }

    const data = await response.json();
    const aiMessage = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ message: aiMessage }), 
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("chatbot-ai error:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "An error occurred" 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
