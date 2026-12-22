import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const DAILY_LIMIT = 15;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Kirish tasdiqlanmadi' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const openaiKey = Deno.env.get('OPENAI_API_KEY');

    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const {
      data: { user },
      error: userError,
    } = await userClient.auth.getUser();

    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Foydalanuvchi aniqlanmadi' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
    if (!message || message.length > 600) {
      return new Response(JSON.stringify({ error: 'Savol 1 dan 600 belgigacha bo‘lishi kerak' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey);

    // Kunlik xabar limitini tekshirish
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);

    const { count } = await adminClient
      .from('ai_messages')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('role', 'user')
      .gte('created_at', startOfDay.toISOString());

    if ((count ?? 0) >= DAILY_LIMIT) {
      return new Response(
        JSON.stringify({ error: `Bugungi kunlik limit (${DAILY_LIMIT} ta savol) tugadi.` }),
        {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        },
      );
    }

    // Bazadan kasblar haqida qisqa kontekst olish (shaxsiy telefon/familiya hech qachon yuborilmaydi!)
    const { data: professions } = await adminClient
      .from('professions')
      .select('slug, title_uz, school_subjects, education_path_uz, education_duration_uz, challenges')
      .limit(50);

    if (!openaiKey) {
      return new Response(
        JSON.stringify({ error: 'OPENAI_API_KEY Edge Function secret sifatida kiritilmagan' }),
        {
          status: 503,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        },
      );
    }

    const systemPrompt = [
      'Sen KasbTop platformasining 13-18 yoshli o‘quvchilar uchun do‘stona kasb maslahatchisisan.',
      'Qoidalar:',
      '1) Faqat o‘zbek tilida (lotin), qisqa, sodda va bolalarga mos gapir.',
      '2) Faqat quyidagi bazadagi kasb ma’lumotlariga tayan. Bilmasang ochiq ayt.',
      '3) Kirish balli, o‘qish narxi yoki maosh raqamlarini HECH QACHON o‘ylab topma; rasmiy manbani tekshirishni eslat.',
      '4) Tibbiy tashxis yoki dori tavsiya qilma.',
      '5) Agar stomatolog/tish doktori haqida so‘ralsa: biologiya va kimyoga e’tibor, 11 yildan keyin odatda 5 yil bakalavriat, qiyinchiliklar, hozirdan nima qilishni ayt.',
      `O‘quvchining ismi: ${firstName || 'Do‘stim'}`,
      `Bazadagi kasblar: ${JSON.stringify(professions ?? [])}`,
    ].join('\n');

    const aiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${openaiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.4,
        max_tokens: 450,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message },
        ],
      }),
    });

    const aiJson = await aiRes.json();
    const reply =
      aiJson?.choices?.[0]?.message?.content?.trim() ??
      'Hozir javob bera olmadim. Birozdan so‘ng qayta urinib ko‘ring.';

    await adminClient.from('ai_messages').insert([
      { user_id: user.id, role: 'user', content: message },
      { user_id: user.id, role: 'assistant', content: reply },
    ]);

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Server xatoligi yuz berdi' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
