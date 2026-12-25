// Optional secure photo-analysis backend.
// Run with: npm install && set OPENAI_API_KEY=... && npm start
// Keep the API key on the server. Never place it in app.js or the browser.
const express=require('express');
const path=require('path');
const app=express();
app.use(express.json({limit:'12mb'}));
app.use(express.static(__dirname));
app.post('/api/analyze-food',async(req,res)=>{
  try{
    if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'AI not configured'});
    const image=req.body.image;
    if(typeof image!=='string'||!image.startsWith('data:image/'))return res.status(400).json({error:'Image required'});
    const response=await fetch('https://api.openai.com/v1/responses',{
      method:'POST',
      headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({
        model:process.env.OPENAI_MODEL||'gpt-4.1-mini',
        input:[{role:'user',content:[
          {type:'input_text',text:'Estimate the visible food and likely serving size from this photo. Return ONLY valid JSON with keys name (string), calories (integer), protein (integer grams), carbs (integer grams), fat (integer grams), portion (short string). If uncertain, give a cautious estimate and say uncertainty in portion. Do not claim exact precision.'},
          {type:'input_image',image_url:image}
        ]}]
      })
    });
    const payload=await response.json();
    if(!response.ok)throw new Error(payload.error?.message||'AI request failed');
    const output=payload.output?.flatMap(x=>x.content||[]).find(x=>x.type==='output_text')?.text||'';
    const cleaned=output.replace(/^```(?:json)?\s*/,'').replace(/\s*```$/,'');
    const parsed=JSON.parse(cleaned);
    res.json(parsed);
  }catch(err){console.error(err);res.status(500).json({error:'Could not analyze photo'})}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`My Daily Fuel running on port ${port}`));
