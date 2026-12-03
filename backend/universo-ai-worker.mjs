// Cloudflare Worker — Universo AI. Aceita a binding Workers AI chamada AI ou IA.
// Opcional: binding de rate limit RATE_LIMITER (recomendado antes de abrir ao público).
const ORIGIN = "https://pablin222.github.io";
const MODEL = "@cf/google/gemma-4-26b-a4b-it";
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const ai = env.AI || env.IA;
    const headers = {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","Vary":"Origin","Access-Control-Allow-Methods":"POST, GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
    if (origin === ORIGIN) headers["Access-Control-Allow-Origin"] = ORIGIN;
    const json = (body, status=200) => new Response(JSON.stringify(body),{status,headers});
    if (origin && origin !== ORIGIN) return json({error:"ORIGEM_NAO_PERMITIDA"},403);
    if (request.method === "OPTIONS") return new Response(null,{status:204,headers});
    if (request.method === "GET") return json({ok:true,service:"Universo AI",bindingConfigured:typeof ai?.run==="function",model:MODEL,version:"1.4",streaming:true});
    if (request.method !== "POST") return json({error:"METODO_INVALIDO"},405);
    if (origin !== ORIGIN) return json({error:"ORIGEM_NAO_PERMITIDA"},403);
    if (!ai?.run) return json({error:"BINDING_AI_AUSENTE"},503);
    try {
      if (env.RATE_LIMITER) {
        const {success} = await env.RATE_LIMITER.limit({key:request.headers.get("CF-Connecting-IP")||"unknown"});
        if (!success) return json({error:"LIMITE_DE_SOLICITACOES"},429);
      }
      if (Number(request.headers.get("Content-Length")||0)>12000) return json({error:"PEDIDO_GRANDE"},413);
      const raw = await request.text();
      if (raw.length>12000) return json({error:"PEDIDO_GRANDE"},413);
      let body;
      try { body=JSON.parse(raw); } catch { return json({error:"JSON_INVALIDO"},400); }
      const tema = typeof body?.tema==="string"?body.tema.trim():"";
      if (body?.modo!=="duvida"||!tema||tema.length>2500) return json({error:"PEDIDO_INVALIDO"},400);
      const streaming=body.stream===true;
      const started=Date.now();
      const result=await ai.run(MODEL,{
        messages:[
          {role:"system",content:"Você é Universo AI, assistente educacional de carreira e tecnologia para estudantes, inclusive adolescentes. Responda em português brasileiro, de forma prática e apropriada à idade. Não invente experiências, não solicite dados pessoais, não forneça instruções perigosas ou ilegais e não afirme que executou testes, consultou vagas ou publicou código sem ter feito isso. Dê uma resposta direta, útil e concisa, sem preâmbulos ou raciocínio interno."},
          {role:"user",content:tema}
        ],max_completion_tokens:500,stream:streaming,temperature:0.3
      });
      if(streaming){
        return new Response(result,{headers:{...headers,"Content-Type":"text/event-stream; charset=utf-8","X-Accel-Buffering":"no"}});
      }
      const answer=result?.choices?.[0]?.message?.content ?? result?.response;
      const text=typeof answer==="string"?answer.trim():"";
      if (!text) return json({error:"RESPOSTA_VAZIA"},502);
      return json({ok:true,text,elapsedMs:Date.now()-started});
    } catch(error) {
      // Não registrar pedidos ou dados pessoais.
      console.error("Falha Workers AI:",error?.name||"Error",error?.code||"sem código");
      return json({error:"WORKERS_AI_INDISPONIVEL",code:String(error?.code||"").slice(0,20)},503);
    }
  }
};
