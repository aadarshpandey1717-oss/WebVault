const sites = [
  {title:'ChatGPT', url:'https://chat.openai.com/', cat:'AI', desc:'AI assistant for writing, coding, and learning.', img:'https://images.unsplash.com/photo-1555949963-aa79dcee9810?q=80&w=1200&auto=format&fit=crop'},
  {title:'Notion', url:'https://www.notion.so/', cat:'Productivity', desc:'All-in-one workspace: notes, tasks, docs.', img:'https://images.unsplash.com/photo-1545235617-9465d70d5f6f?q=80&w=1200&auto=format&fit=crop'},
  {title:'Canva', url:'https://www.canva.com/', cat:'Entertainment', desc:'Design posters and social content quickly.', img:'https://images.unsplash.com/photo-1526378726738-3b85f7f2a8f8?q=80&w=1200&auto=format&fit=crop'},
  {title:'Khan Academy', url:'https://www.khanacademy.org/', cat:'Education', desc:'Free lessons for school subjects and exams.', img:'https://images.unsplash.com/photo-1584697964199-3d0b9b7c1c02?q=80&w=1200&auto=format&fit=crop'},
  {title:'Google Drive', url:'https://drive.google.com/', cat:'Daily', desc:'Cloud storage and collaboration.', img:'https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?q=80&w=1200&auto=format&fit=crop'},
  {title:'YouTube', url:'https://www.youtube.com/', cat:'Entertainment', desc:'Video tutorials, entertainment, and vlogs.', img:'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop'},
  {title:'StackOverflow', url:'https://stackoverflow.com/', cat:'Tech', desc:'Programming Q&A and developer community.', img:'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop'},
  {title:'Gmail', url:'https://mail.google.com/', cat:'Daily', desc:'Email and daily communication tools.', img:'https://images.unsplash.com/photo-1588693470958-b9b1d21a31df?q=80&w=1200&auto=format&fit=crop'},
  {title:'Remove.bg', url:'https://www.remove.bg/', cat:'Productivity', desc:'Remove image backgrounds in one click.', img:'https://images.unsplash.com/photo-1521120098170-2f3b3f1f4f5a?q=80&w=1200&auto=format&fit=crop'},
  {title:'Futurepedia', url:'https://www.futurepedia.io/', cat:'AI', desc:'Directory of trending AI tools.', img:'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1200&auto=format&fit=crop'}
];

const grid = document.getElementById('grid');
const search = document.getElementById('search');
const pills = Array.from(document.querySelectorAll('.pill'));

function createCard(s){
  const a = document.createElement('a');
  a.className = 'card';
  a.href = s.url;
  a.target = '_blank';
  a.innerHTML = `
    <div class="thumb" style="background-image:url('${s.img}')"></div>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
    <div style="display:flex;gap:8px;align-items:center;margin-top:10px">
      <div style="font-size:13px;color:#6b7280;padding:6px 8px;border-radius:8px;border:1px solid #eef6ff">${s.cat}</div>
      <a class="btn" href="${s.url}" target="_blank">Open</a>
    </div>
  `;
  return a;
}

function render(filter, q){
  grid.innerHTML = '';
  const query = (q||'').trim().toLowerCase();
  sites.forEach(s=>{
    const matchCat = (filter==='all') || (s.cat.toLowerCase()===filter.toLowerCase());
    const matchQ = query === '' || s.title.toLowerCase().includes(query) || s.desc.toLowerCase().includes(query) || s.cat.toLowerCase().includes(query);
    if(matchCat && matchQ){
      grid.appendChild(createCard(s));
    }
  });
}

// initial render
render('all','');

// search event
search.addEventListener('input', ()=> {
  render(currentFilter, search.value);
});

// pills events
let currentFilter = 'all';
pills.forEach(p=>{
  p.addEventListener('click', ()=> {
    pills.forEach(x=>x.classList.remove('active'));
    p.classList.add('active');
    currentFilter = p.dataset.cat;
    render(currentFilter, search.value);
  });
});
