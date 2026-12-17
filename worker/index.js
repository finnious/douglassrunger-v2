// Cloudflare Worker: serves the static Astro build and handles lead-form posts.
// POST /api/lead  -> forwards the submission as JSON to env.LEAD_WEBHOOK_URL (if set), then redirects to /thank-you/
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/lead' && request.method === 'POST') {
      const form = await request.formData();
      // simple honeypot
      if (form.get('company_website')) return Response.redirect(new URL('/thank-you/', url), 303);

      const lead = {};
      for (const [k, v] of form.entries()) if (k !== 'company_website') lead[k] = String(v).slice(0, 5000);
      lead.submitted_at = new Date().toISOString();
      lead.page = request.headers.get('referer') || '';
      lead.ip_country = request.cf?.country || '';

      if (env.LEAD_WEBHOOK_URL) {
        try {
          await fetch(env.LEAD_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(lead),
          });
        } catch (e) {
          console.error('lead webhook failed', e);
        }
      } else {
        console.log('LEAD (no LEAD_WEBHOOK_URL set):', JSON.stringify(lead));
      }
      const back = new URL('/thank-you/', url);
      if (lead.source) back.searchParams.set('from', lead.source);
      return Response.redirect(back, 303);
    }

    const res = await env.ASSETS.fetch(request);
    // keep review copies out of search engines
    if (!url.hostname.endsWith('douglassrunger.com')) {
      const r = new Response(res.body, res);
      r.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return r;
    }
    return res;
  },
};
