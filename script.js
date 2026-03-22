(function(){
  const cfg = window.EXERCISE_CONFIG || { correctAnswer: 96, maxGroups: 25 };
  const groupGrid = document.getElementById('groupGrid');
  const leaderboardList = document.getElementById('leaderboardList');
  const startBtn = document.getElementById('startRound');
  const stopBtn = document.getElementById('stopRound');
  const revealBtn = document.getElementById('revealAnswer');
  const groupCountInput = document.getElementById('groupCount');
  const roundSecondsInput = document.getElementById('roundSeconds');
  const timerEl = document.getElementById('timer');
  const answerEl = document.getElementById('answer');

  let timerId = null, remaining = 0, groups = [];

  function mmss(s){ const m=Math.floor(s/60), x=s%60; return `${String(m).padStart(2,'0')}:${String(x).padStart(2,'0')}`; }

  function buildGroups(){
    const n = Math.min(parseInt(groupCountInput.value||'0',10)||0, cfg.maxGroups);
    groupGrid.innerHTML = '';
    groups = Array.from({length:n}, (_,i)=>({ id:i+1, name:'', order:null, submitted:false }));
    for(const g of groups){
      const card = document.createElement('div');
      card.className = 'group-card';
      card.dataset.id = g.id;
      card.innerHTML = `
        <h3>Group ${g.id}</h3>
        <div class="row">
          <label for="name-${g.id}">Team name</label>
          <input id="name-${g.id}" type="text" placeholder="e.g., Blue Dolphins"/>
        </div>
        <div class="row">
          <label for="order-${g.id}">Order</label>
          <input id="order-${g.id}" class="cases" type="number" inputmode="numeric" min="0" max="999" placeholder="cases"/>
          <button class="submit">Submit</button>
        </div>`;
      groupGrid.appendChild(card);
      const nameInput = card.querySelector(`#name-${g.id}`);
      const orderInput = card.querySelector(`#order-${g.id}`);
      const submitBtn = card.querySelector('.submit');
      submitBtn.addEventListener('click', ()=>{
        const name = nameInput.value.trim() || `Group ${g.id}`;
        const val = parseInt(orderInput.value,10);
        if(Number.isNaN(val)){ orderInput.classList.add('invalid'); orderInput.focus(); return; }
        orderInput.classList.remove('invalid'); orderInput.classList.add('valid');
        g.name = name; g.order = val; g.submitted = true;
        submitBtn.disabled = true; submitBtn.textContent = 'Submitted';
        renderLeaderboard();
      });
    }
    renderLeaderboard();
  }

  function renderLeaderboard(){
    const submitted = groups.filter(g=>g.submitted && typeof g.order==='number');
    submitted.sort((a,b)=> Math.abs(a.order - cfg.correctAnswer) - Math.abs(b.order - cfg.correctAnswer));
    leaderboardList.innerHTML = '';
    submitted.forEach((g,idx)=>{
      const li = document.createElement('li');
      const diff = Math.abs(g.order - cfg.correctAnswer);
      li.textContent = `#${idx+1} – ${g.name}: ${g.order} cases (Δ ${diff})`;
      leaderboardList.appendChild(li);
    });
  }

  function startRound(){
    remaining = Math.max(10, Math.min(600, parseInt(roundSecondsInput.value||'60',10)));
    timerEl.textContent = mmss(remaining);
    clearInterval(timerId);
    timerId = setInterval(()=>{
      remaining--; timerEl.textContent = mmss(remaining);
      if(remaining<=0){ clearInterval(timerId); timerId=null; alert('Time! Please submit your orders.'); }
    }, 1000);
  }
  function stopRound(){ clearInterval(timerId); timerId=null; }
  function reveal(){ answerEl.classList.remove('hidden'); renderLeaderboard(); }

  document.getElementById('buildGroups').addEventListener('click', buildGroups);
  startBtn.addEventListener('click', startRound);
  stopBtn.addEventListener('click', stopRound);
  revealBtn.addEventListener('click', reveal);
  buildGroups();
  timerEl.textContent = mmss(parseInt(roundSecondsInput.value||'60',10));
})();
