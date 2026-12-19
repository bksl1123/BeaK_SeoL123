(()=>{
 const data=window.SITE_DATA||{}; const list=data.prompts||[]; const params=new URLSearchParams(location.search); const id=params.get('id');
 const item=list.find((p,i)=>p.id===id || (!p.id && `prompt-${String(i+1).padStart(3,'0')}`===id));
 const root=document.getElementById('promptDetail');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const imgPath=p=>p? (p.startsWith('http')||p.startsWith('/')?p:p):'';
 if(!item){root.innerHTML='<div class="prompt-detail-empty"><p>요청하신 프롬프트를 찾을 수 없습니다.</p><a href="index.html#prompts">프롬프트 목록으로 돌아가기</a></div>';return;}
 const key='beak-seol-note-'+(item.id||id);
 root.innerHTML=`<p class="prompt-detail-kicker">${esc((item.category||'prompt').toUpperCase())} / SNOW APPLE ARCHIVE</p><h1 class="prompt-detail-title">${esc(item.title||'이름 없는 프롬프트')}</h1><div class="prompt-detail-image-wrap">${item.image?`<img class="prompt-detail-hero" id="detailHero" src="${esc(imgPath(item.image))}" alt="${esc(item.title||'프롬프트 이미지')}">`:'<div class="prompt-detail-empty">대표 이미지가 등록되지 않았습니다.</div>'}</div><div class="prompt-detail-gallery" id="detailGallery"></div><div class="prompt-detail-description">${esc(item.description||'')}</div><div class="prompt-detail-note"><label for="detailNote">A LITTLE NOTE / DESCRIPTION</label><textarea id="detailNote" placeholder="이 프롬프트에 대한 설명이나 사용 메모를 적어두세요."></textarea><small>메모는 현재 브라우저에 저장됩니다.</small></div><div class="prompt-detail-actions"><button class="primary" id="copyPrompt" ${item.text&&item.text.trim()?'':'disabled'}>COPY PROMPT ↗</button><button id="copyLink">COPY SHARE LINK ↗</button></div><p class="prompt-detail-status" id="detailStatus" aria-live="polite"></p>`;
 const hero=document.getElementById('detailHero'), gallery=document.getElementById('detailGallery');
 (item.gallery||[]).forEach((src,i)=>{const im=document.createElement('img');im.src=imgPath(src);im.alt=`${item.title||'프롬프트'} 추가 이미지 ${i+1}`;im.addEventListener('click',()=>{if(hero)hero.src=im.src;gallery.querySelectorAll('img').forEach(x=>x.classList.remove('active'));im.classList.add('active');});gallery.appendChild(im);});
 const note=document.getElementById('detailNote');note.value=localStorage.getItem(key)||item.description||'';note.addEventListener('input',()=>localStorage.setItem(key,note.value));
 const status=document.getElementById('detailStatus');
 document.getElementById('copyPrompt').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(item.text||'');status.textContent='프롬프트를 복사했습니다.';}catch(e){status.textContent='복사 권한을 확인해 주세요.';}});
 document.getElementById('copyLink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);status.textContent='공유 링크를 복사했습니다.';}catch(e){status.textContent='주소창의 링크를 복사해 주세요.';}});
})();