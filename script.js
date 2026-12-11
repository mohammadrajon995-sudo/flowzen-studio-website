const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
  }));
}
const year=document.querySelector('#year');
if(year)year.textContent=new Date().getFullYear();

const dialog=document.querySelector('#detail-dialog');
const title=document.querySelector('#dialog-title');
const kicker=document.querySelector('#dialog-kicker');
const description=document.querySelector('#dialog-description');
const points=document.querySelector('#dialog-points');
const cta=document.querySelector('#dialog-cta');
const details={
  workflow:{kind:'SERVICE / AUTOMATION',title:'AI Workflow Automation',description:'Connect the tools your team already uses and reduce repetitive work with carefully designed, testable automations.',points:['Map the current process and identify repetitive steps','Connect apps through APIs, webhooks and databases','Add validation, duplicate protection and error handling','Test the workflow and document how it operates']},
  chatbots:{kind:'SERVICE / AI ASSISTANTS',title:'AI Chatbots & Knowledge Assistants',description:'Build assistants that answer from approved business information, guide customers and hand off uncertain requests safely.',points:['Ground answers in your business knowledge','Add useful fallback and escalation paths','Connect customer channels and internal tools','Test real questions and edge cases']},
  voice:{kind:'SERVICE / VOICE AUTOMATION',title:'AI Voice Agents',description:'Create voice workflows for enquiries, information collection and appointment requests with clear validation and handoff.',points:['Capture caller details and intent','Check business rules and availability','Connect booking records and notifications','Handle unavailable slots and exceptions']},
  integration:{kind:'SERVICE / CONNECTED SYSTEMS',title:'API & Tool Integration',description:'Make separate business tools work together through dependable data exchange and clear workflow logic.',points:['Connect REST APIs and webhooks','Transform and validate incoming data','Handle authentication and API errors','Keep records consistent across systems']},
  systems:{kind:'SERVICE / BUSINESS OPERATIONS',title:'Business Management Systems',description:'Organize leads, customer information and follow-up processes so teams can act with better context.',points:['Structure customer and lead records','Automate reminders and follow-ups','Add duplicate checks and activity history','Create practical handover documentation']},
  brightcare:{kind:'DEMO PROJECT / VOICE AUTOMATION',title:'BrightCare AI Voice Receptionist',description:'A clinic appointment workflow demonstration built to validate requests, check availability and keep booking records consistent.',points:['Validates patient name, email and phone','Checks clinic hours and appointment availability','Prevents duplicate booking requests','Stores outcomes and sends email notifications']},
  technova:{kind:'DEMO PROJECT / RAG CHATBOT',title:'TechNova Knowledge-Base Assistant',description:'A retrieval-augmented assistant that answers store-policy questions using a curated knowledge base and a clear fallback.',points:['Uses a Supabase vector knowledge store','Retrieves relevant policy information','Answers shipping, returns and warranty questions','Falls back when the knowledge base has no answer']},
  support:{kind:'DEMO PROJECT / CUSTOMER SUPPORT',title:'AI Customer Support Agent',description:'A structured support demonstration that classifies customer requests and applies business rules before routing them.',points:['Classifies order, refund and product questions','Applies order lookup and refund policy rules','Prevents duplicate support requests','Routes sensitive or uncertain cases for review']}
};
function openDetails(key){
  const item=details[key];if(!item||!dialog)return;
  kicker.textContent=item.kind;title.textContent=item.title;description.textContent=item.description;
  points.replaceChildren(...item.points.map(text=>{
    const row=document.createElement('div');row.className='dialog-point';
    const mark=document.createElement('b');mark.textContent='✓';
    const copy=document.createElement('span');copy.textContent=text;row.append(mark,copy);return row;
  }));
  dialog.showModal();
}
document.querySelectorAll('[data-detail]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();openDetails(link.dataset.detail);
}));
document.querySelectorAll('[data-project]').forEach(card=>{
  card.addEventListener('click',()=>openDetails(card.dataset.project));
  card.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetails(card.dataset.project);}
  });
});
const close=dialog?.querySelector('.dialog-close');
if(close)close.addEventListener('click',()=>dialog.close());
if(dialog)dialog.addEventListener('click',event=>{
  if(event.target===dialog)dialog.close();
});
if(cta)cta.addEventListener('click',()=>{if(dialog)dialog.close();});
