export const snapshot = [
  {
    "name": "The-Qualified-Path",
    "description": "Scholarship guidance for Pakistani students",
    "group": "Web"
  },
  {
    "name": "Pneumonia-Detector",
    "description": "Chest X-ray classification with Grad-CAM",
    "group": "AI / ML"
  },
  {
    "name": "remote-sensing-communication-cansat",
    "description": "Sensor integration and radio telemetry",
    "group": "Embedded"
  },
  {
    "name": "Cloudly-Saas-Analytics-Dashboard",
    "description": "SaaS product analytics dashboard",
    "group": "Data"
  },
  {
    "name": "personal-profile-page",
    "description": "Early HTML profile",
    "group": "Web"
  },
  {
    "name": "AI-Resume-Assistant",
    "description": "AI-assisted CV review",
    "group": "AI / ML"
  },
  {
    "name": "AI-LEARNING-ROADMAP-GENERATOR",
    "description": "Personalized learning paths",
    "group": "AI / ML"
  },
  {
    "name": "AI-content-Assistant",
    "description": "Social content drafting",
    "group": "AI / ML"
  },
  {
    "name": "AI-EMAIL-GENERATOR",
    "description": "Email drafting with tone controls",
    "group": "AI / ML"
  },
  {
    "name": "PDF-RAG-Chatbot",
    "description": "Question answering over PDFs",
    "group": "Retrieval"
  },
  {
    "name": "AI-study-pack-generator-using-Ai-worklfow",
    "description": "Study materials from course content",
    "group": "AI / ML"
  },
  {
    "name": "AI-HR-POLICY-ASSISTANT",
    "description": "HR policy document retrieval",
    "group": "Retrieval"
  },
  {
    "name": "RASAI-AI",
    "description": "Multi-domain helpdesk prototype",
    "group": "AI / ML"
  },
  {
    "name": "PAKISTAN-CYBER-LAW-RAG-APPLICATION",
    "description": "Cyber law document search",
    "group": "Retrieval"
  },
  {
    "name": "shopAI",
    "description": "Retail workflow assistant",
    "group": "AI / ML"
  },
  {
    "name": "ADVANCED-RAG-BASED-AI-DOCUMENT-ASSISTANT",
    "description": "Multi-format document retrieval",
    "group": "Retrieval"
  },
  {
    "name": "Practice-HTML-page",
    "description": "Multi-page HTML practice",
    "group": "Web"
  },
  {
    "name": "Qaisar-baloch",
    "description": "GitHub engineering profile",
    "group": "Profile"
  },
  {
    "name": "qaisar-portfolio",
    "description": "React and TypeScript portfolio",
    "group": "Web"
  },
  {
    "name": "AstroVitals-PAK",
    "description": "Simulated astronaut health telemetry",
    "group": "Web"
  },
  {
    "name": "transferguard-hungary",
    "description": "Offline transit transfer decisions",
    "group": "Transport"
  }
]

type Repo = {topics?:string[];name:string; description:string|null; language:string|null; fork:boolean; archived:boolean; private:boolean}

export async function discover(signal:AbortSignal){
  const found = new Map<string,typeof snapshot[number]>()
  for(let page=1;;page++){
    const response=await fetch('https://api.github.com/users/Qaisar-baloch/repos?type=owner&sort=created&direction=desc&per_page=100&page='+page,{signal})
    if(!response.ok) throw Error('GitHub unavailable')
    const batch:Repo[]=await response.json()
    for(const repo of batch){
      if(repo.private || !/^[a-zA-Z0-9._-]+$/.test(repo.name)) continue
      const known=snapshot.find(x=>x.name===repo.name)
      const tags=[repo.name,...(repo.topics||[]),repo.description||''].join(' ')
      const field=/tinyml|edge[-_ ]?ai|tflite|onnx/i.test(tags)?'Edge AI':
        /esp32|stm32|arduino|firmware|embedded|microcontroller|kicad|pcb/i.test(tags)?'Embedded':
        /\brag\b|faiss|retrieval/i.test(tags)?'Retrieval':
        /pytorch|tensorflow|machine learning|computer vision|\bai\b/i.test(tags)?'AI / ML':null
      found.set(repo.name,{
        name:repo.name,
        group:repo.archived?'Archived':repo.fork?'Fork':known?.group||field||repo.language||'Other',
        description:repo.description||known?.description||'View source on GitHub'
      })
    }
    if(batch.length<100) break
  }
  if(!found.size) throw Error('Empty response')
  return Array.from(found.values())
}
