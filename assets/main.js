/* Primer carrete: en cada visita salen todos los trabajos, en otro orden y con otros fotogramas */
(()=>{
const works=[
 ["Cenizas", "Cenizas", ["carrete/01", "carrete/extra/cenizas-1", "carrete/extra/cenizas-2", "carrete/extra/cenizas-3"]],
 ["Varillas II", "Varillas II", ["carrete/11", "carrete/extra/varillas-1", "carrete/extra/varillas-2", "carrete/extra/varillas-3"]],
 ["Si no lo veo, no lo creo", "Si no lo veo", ["carrete/extra/novi-1", "carrete/extra/novi-2", "carrete/extra/novi-3"]],
 ["Santos que yo te pinte", "Santos", ["carrete/extra/santos-1", "carrete/extra/santos-2", "carrete/extra/santos-3"]],
 ["Domingo de bote / Domingo de voto", "Domingo de bote", ["carrete/extra/domingo-1", "carrete/extra/domingo-2", "carrete/extra/domingo-3"]],
 ["Mala leche", "Mala leche", ["carrete/05", "carrete/extra/leche-1", "carrete/extra/leche-2"]],
 ["Ruleta charra", "Ruleta charra", ["carrete/09", "carrete/extra/ruleta-2", "carrete/extra/ruleta-3"]],
 ["Tele-Vidente", "Tele-Vidente", ["carrete/extra/tele-1", "carrete/extra/tele-2", "carrete/extra/tele-3"]],
 ["Donde hubo fuego", "Donde hubo fuego", ["carrete/07", "carrete/extra/fuego-2", "carrete/extra/fuego-3"]],
 ["En los 90", "En los 90", ["carrete/03", "carrete/extra/venturi-1", "carrete/extra/venturi-2", "carrete/extra/venturi-3"]],
 ["Sfera con Sfera", "Sfera con Sfera", ["carrete/02", "carrete/06", "carrete/10", "carrete/extra/sfera-1", "carrete/extra/sfera-2", "carrete/extra/sfera-3", "carrete/extra/sfera-4", "carrete/extra/sfera-5", "carrete/extra/sfera-6", "carrete/extra/sfera-7", "carrete/extra/sfera-8"]],
 ["Suso Sánchez · 25 años de música", "Suso · 25 años", ["carrete/04", "carrete/08", "carrete/12", "carrete/extra/suso-1", "carrete/extra/suso-2", "carrete/extra/suso-3", "carrete/extra/suso-4", "carrete/extra/suso-5", "carrete/extra/suso-6", "carrete/extra/suso-7", "carrete/extra/suso-8"]],
];
const track=document.querySelector('.film:not(.coin-film) .film-track');if(!track)return;
const shuffle=list=>{for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list};
const frames=shuffle(works.map(([work,label,pics])=>({work,label,pic:pics[Math.floor(Math.random()*pics.length)]})));
const html=copy=>frames.map(({work,label,pic},i)=>'<button type="button" class="film-frame" data-work="'+work+'" '+(copy?'aria-hidden="true" tabindex="-1"':'aria-label="Abrir '+work+'"')+'><span class="film-num">'+(i+1)+'A ▸</span><img src="media/'+pic+'.webp" alt="" width="360" height="240" decoding="async"><span class="film-word">'+label+'</span></button>').join('');
track.innerHTML=html(false)+html(true);
})();


    // Añade tus trabajos aquí. Usa archivos en una carpeta "media" junto a este HTML.
    // Imagen: { title: '...', type: 'Fotografía', year: '2026', src: 'media/foto.jpg' }
    // Video:  { title: '...', type: 'Video', year: '2026', src: 'media/video.mp4', poster: 'media/portada.jpg' }
    /* Medidas de cada foto (ancho, alto) */
    const photoSizes={"media/sfera-con-sfera/dscn2577.webp":[1600,1200],"media/sfera-con-sfera/dscn2588.webp":[1600,1200],"media/sfera-con-sfera/dscn2601.webp":[1600,1200],"media/sfera-con-sfera/dscn2623.webp":[1600,1200],"media/sfera-con-sfera/dscn2645.webp":[1600,1200],"media/sfera-con-sfera/p7310334.webp":[1600,1200],"media/sfera-con-sfera/p8010404.webp":[1600,1200],"media/sfera-con-sfera/p8010419.webp":[1600,1200],"media/sfera-con-sfera/p8020526.webp":[1600,1200],"media/sfera-con-sfera/p8020528.webp":[1600,1200],"media/sfera-con-sfera/p8050002.webp":[1600,1200],"media/sfera-con-sfera/p8050003.webp":[1600,1200],"media/suso-sanchez-25-aniversario/DSC00558.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00568.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00585.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00623.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00645.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00682.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00732.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00748.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00757.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00786.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00986.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC00988.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01122.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01138.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01162.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01256.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01277.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01350.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01412.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01460.webp":[2000,1335],"media/suso-sanchez-25-aniversario/DSC01486.webp":[2000,1335]};
    const projects = [
      { title: 'Prácticas de Narrativas', type: 'Otros', label: 'Proyecto académico', year: '2026 · Con Daniel Acle', description: 'Una escena cada semana, en clase con nuestro profesor Daniel Acle.', posterClips: [{src:'media/previews/Preview cenizas.mp4'},{src:'media/previews/Varillas II preview.mp4'},{src:'media/previews/Si no lo veo no lo creo preview.mp4'},{src:'media/previews/Santos que yo te pinte preview.mp4'},{src:'media/previews/Domingo de bote preview.mp4'},{src:'media/previews/Mala leche preview.mp4'},{src:'media/previews/Ruleta charra preview.mp4'},{src:'media/previews/Preview TeleVidente.mp4'},{src:'media/previews/Donde hubo fuego preview.mp4'}], scenes: [
        { title: 'Cenizas', roles: 'Guion técnico · operador de cámara', youtubeId: 'gT90f00a43U', preview: 'media/previews/Preview cenizas.mp4' },
        { title: 'Varillas II', roles: 'Operador de cámara', youtubeId: 'kY9AltihngU', preview: 'media/previews/Varillas II preview.mp4' },
        { title: 'Si no lo veo, no lo creo', roles: 'Actuación · guion', youtubeId: 'MNnGBt0FPX8', preview: 'media/previews/Si no lo veo no lo creo preview.mp4' },
        { title: 'Santos que yo te pinte', roles: 'Guion técnico · operador de cámara', youtubeId: 'uPHL0W-F4Eg', preview: 'media/previews/Santos que yo te pinte preview.mp4' },
        { title: 'Domingo de bote / Domingo de voto', roles: 'Operador de cámara', youtubeId: 'VhECM-04Spo', preview: 'media/previews/Domingo de bote preview.mp4' },
        { title: 'Mala leche', roles: 'Guion técnico · operador de cámara', youtubeId: 'xyjN12RLN60', preview: 'media/previews/Mala leche preview.mp4' },
        { title: 'Ruleta charra', roles: 'Actuación · guion', youtubeId: 'tpcdje7JuDI', preview: 'media/previews/Ruleta charra preview.mp4' },
        { title: 'Tele-Vidente', roles: 'Operador de cámara', youtubeId: 'PN1bOtu1QLo', preview: 'media/previews/Preview TeleVidente.mp4' },
        { title: 'Donde hubo fuego', roles: 'Actuación · operador de cámara', youtubeId: 'hCjrgh5E4tA', preview: 'media/previews/Donde hubo fuego preview.mp4' }
      ] },
      { title: 'En los 90', type: 'Video', label: 'Proyecto independiente', year: '2026 · Videoclip musical', preview: 'media/previews/Venturí preview.mp4', previewPoster: 'media/previews/venturi-portada.webp', poster: 'https://i.ytimg.com/vi/M7Vm8A_Iy9s/hqdefault.jpg', youtubeId: 'M7Vm8A_Iy9s', externalUrl: 'https://www.youtube.com/watch?v=M7Vm8A_Iy9s', description: 'Una colaboración que empezó mucho antes de que existiera Seis Pelas.', story: '<div class="project-story"><p>Hace unos años, después de un concierto en León, uno de los futuros integrantes de Seis Pelas conoció a Venturi. El contacto se mantuvo con el tiempo y, cuando Seis Pelas fue tomando forma se dio la oportunidad de trabajar juntos.</p><p>Les propusimos realizar un videoclip y ellos nos dieron una canción que todavía no se había publicado. El acuerdo era sencillo: si el resultado les convencía, tendría recorrido oficial; si no, se quedaría en un ejercicio más. Les gustó tanto que la imagen del trabajo terminó convirtiéndose en la portada del álbum <em>En los 90</em>.</p></div>' },
      { title: 'Sfera con Sfera', type: 'Fotografía', year: '2026 · Serie fotográfica', src: 'media/sfera-con-sfera/p8050002.webp', gallery: ["media/sfera-con-sfera/p8050003.webp","media/sfera-con-sfera/p8010404.webp","media/sfera-con-sfera/dscn2623.webp","media/sfera-con-sfera/p7310334.webp","media/sfera-con-sfera/dscn2645.webp","media/sfera-con-sfera/p8050002.webp","media/sfera-con-sfera/p8010419.webp","media/sfera-con-sfera/p8020528.webp","media/sfera-con-sfera/p8020526.webp","media/sfera-con-sfera/dscn2588.webp","media/sfera-con-sfera/dscn2577.webp","media/sfera-con-sfera/dscn2601.webp"], description: 'Una reinterpretación fotográfica de Roma desde la mirada de quien acaba de llegar. El recorrido sigue la luz, del día a la noche, para recoger lo efímero de una visita que se quedó corta.' },
      { title: 'Suso Sánchez · 25 años de música', type: 'Fotografía', year: '2024 · Palacio de Congresos de Badajoz', src: 'media/suso-sanchez-25-aniversario/DSC01460.webp', gallery: ["media/suso-sanchez-25-aniversario/DSC01460.webp","media/suso-sanchez-25-aniversario/DSC00558.webp","media/suso-sanchez-25-aniversario/DSC00568.webp","media/suso-sanchez-25-aniversario/DSC00585.webp","media/suso-sanchez-25-aniversario/DSC00623.webp","media/suso-sanchez-25-aniversario/DSC00645.webp","media/suso-sanchez-25-aniversario/DSC00682.webp","media/suso-sanchez-25-aniversario/DSC00732.webp","media/suso-sanchez-25-aniversario/DSC00748.webp","media/suso-sanchez-25-aniversario/DSC00757.webp","media/suso-sanchez-25-aniversario/DSC00786.webp","media/suso-sanchez-25-aniversario/DSC00986.webp","media/suso-sanchez-25-aniversario/DSC00988.webp","media/suso-sanchez-25-aniversario/DSC01122.webp","media/suso-sanchez-25-aniversario/DSC01138.webp","media/suso-sanchez-25-aniversario/DSC01162.webp","media/suso-sanchez-25-aniversario/DSC01256.webp","media/suso-sanchez-25-aniversario/DSC01277.webp","media/suso-sanchez-25-aniversario/DSC01350.webp","media/suso-sanchez-25-aniversario/DSC01412.webp","media/suso-sanchez-25-aniversario/DSC01486.webp"], description: 'El 28 de diciembre de 2024, el Palacio de Congresos de Badajoz acogió la celebración del 25 aniversario de la carrera musical de Suso Sánchez. Esta serie reúne algunos de los momentos más memorables de aquella noche.' },
    ];
    const grid=document.querySelector('#project-grid'), count=document.querySelector('#project-count'), detail=document.querySelector('#project-detail'), detailInner=document.querySelector('#project-detail-inner'), lightbox=document.querySelector('#lightbox'), lightboxContent=document.querySelector('#lightbox-content'), photoViewer=document.querySelector('#photo-viewer'), photoViewerImage=document.querySelector('#photo-viewer-image'), photoViewerCount=document.querySelector('#photo-viewer-count');
    let activeGallery=[], activePhotoIndex=0, detailCloseToken=0, activeProjects=[], currentProjectIndex=0;
    function startCrossfadeSequence(container,clips){
      if(!container||!clips.length)return;
      container.innerHTML='';
      const layers=[0,1].map(()=>{
        const el=document.createElement('div');
        el.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;overflow:hidden';
        container.appendChild(el);return el;
      });
      let index=0,active=0,switching=false,imageTimer=null,upcoming=null;
      const isImage=src=>/\.(?:jpe?g|png|webp)(?:[?#].*)?$/i.test(src)||src.includes('i.ytimg.com/');
      function prepare(layer,clip){
        return new Promise((resolve,reject)=>{
          layer.innerHTML='';
          let media;
          if(isImage(clip.src)){
            media=document.createElement('img');
            media.alt='Fotograma de una práctica de Narrativas';
            media.loading='eager';media.decoding='async';
            media.style.cssText='display:block;width:100%;height:100%;object-fit:cover';
            media.onload=()=>resolve();
            media.onerror=()=>reject(new Error('No se pudo cargar la miniatura'));
            media.src=clip.src;
          }else{
            media=document.createElement('video');
            media.muted=true;media.defaultMuted=true;media.playsInline=true;media.preload='auto';
            media.style.cssText='display:block;width:100%;height:100%;object-fit:cover';
            media.addEventListener('canplay',()=>{
              if(clip.start!=null&&Math.abs(media.currentTime-clip.start)>.15){
                const onSeek=()=>resolve();
                media.addEventListener('seeked',onSeek,{once:true});
                try{media.currentTime=clip.start}catch(e){resolve()}
              }else resolve();
            },{once:true});
            media.addEventListener('error',()=>reject(new Error('No se pudo cargar el preview')),{once:true});
            media.src=clip.src;media.load();
          }
          layer.appendChild(media);
        });
      }
      /* La siguiente preview se carga escondida mientras suena la actual, para poder cortar sin fundido */
      function preload(){
        upcoming=prepare(layers[1-active],clips[(index+1)%clips.length]);
        upcoming.catch(()=>{});
      }
      function scheduleCurrent(layer,clip){
        clearTimeout(imageTimer);
        preload();
        const media=layer.firstElementChild;
        if(!media)return;
        if(media.tagName==='IMG'){
          imageTimer=window.setTimeout(advance,2600);
        }else{
          const check=()=>{
            if(switching||layers[active]!==layer)return;
            const remaining=clip.end!=null?clip.end-media.currentTime:media.duration-media.currentTime;
            if(Number.isFinite(remaining)&&remaining<=.06)advance();
          };
          media.addEventListener('timeupdate',check);
          media.addEventListener('ended',advance,{once:true});
        }
      }
      async function advance(){
        if(switching)return;
        switching=true;
        const old=active,next=1-active,nextIndex=(index+1)%clips.length;
        clearTimeout(imageTimer);
        try{
          await upcoming;
          const nextMedia=layers[next].firstElementChild;
          if(nextMedia&&nextMedia.tagName==='VIDEO')await nextMedia.play().catch(()=>{});
          /* Corte limpio: primero aparece la nueva y en el mismo fotograma se esconde la anterior */
          layers[next].style.opacity='1';layers[old].style.opacity='0';
          const previous=layers[old].firstElementChild;
          if(previous&&previous.tagName==='VIDEO')previous.pause();
          active=next;index=nextIndex;switching=false;
          scheduleCurrent(layers[active],clips[index]);
        }catch(error){
          /* Si una preview falla, se salta y se mantiene la imagen actual mientras tanto */
          index=nextIndex;switching=false;preload();
          imageTimer=window.setTimeout(advance,900);
        }
      }
      prepare(layers[0],clips[0]).then(()=>{
        const first=layers[0].firstElementChild;
        if(first&&first.tagName==='VIDEO')first.play().catch(()=>{});
        layers[0].style.opacity='1';
        scheduleCurrent(layers[0],clips[0]);
      }).catch(()=>{});
    }
    function render(filter='Todos'){
      closeProjectDetail();
      activeProjects=projects.filter(p=>filter==='Todos'||(filter==='Video'&&(p.type==='Video'||p.scenes))||(filter==='Otros'&&!['Video','Fotografía'].includes(p.type))||p.type===filter);
      currentProjectIndex=0;
      renderProjectSlide();
    }
    const cardVideoObserver=('IntersectionObserver'in window)?new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(!target.isConnected){cardVideoObserver.unobserve(target);return}
      if(isIntersecting)target.play().catch(()=>{});else target.pause();
    })):null;
    function renderProjectSlide(direction=1){
      const items=activeProjects;
      count.textContent=items.length?`${currentProjectIndex+1} / ${items.length} proyectos`:'0 proyectos';
      document.querySelector('.empty-note').hidden=items.length>0;
      const previous=document.querySelector('.project-arrow-prev');
      const next=document.querySelector('.project-arrow-next');
      previous.disabled=next.disabled=items.length<2;
      previous.hidden=next.hidden=items.length<2;
      grid.innerHTML=items.length?[items[currentProjectIndex]].map(p=>{
        let mediaContent='';
        if(p.posterClips){
          mediaContent='<span class="narrative-cover" data-poster-clips="'+encodeURIComponent(JSON.stringify(p.posterClips))+'"></span>';
        }else if(p.posterVideo){
          mediaContent='<span class="placeholder" data-poster-video="'+p.posterVideo+'"></span>';
        }else if(p.type==='Video'&&p.preview){
          mediaContent='<video src="'+p.preview+'"'+(p.previewPoster?' poster="'+p.previewPoster+'"':'')+' muted playsinline loop preload="metadata"></video>';
        }else if(p.src&&p.type==='Video'){
          mediaContent=p.poster?'<img src="'+p.poster+'" alt="Fotograma de '+p.title+'" loading="lazy" decoding="async">':'<video src="'+p.src+'" poster="'+(p.poster||'')+'" muted playsinline preload="metadata"></video>';
        }else if(p.src){
          mediaContent='<img src="'+p.src+'" alt="'+p.title+'" loading="lazy" decoding="async">';
        }else{
          mediaContent='<span class="placeholder"></span>';
        }
        return '<article class="project '+(p.title==='Suso Sánchez · 25 años de música'?'suso-project':p.title==='Sfera con Sfera'?'sfera-project':'')+'"><button class="media" data-index="'+projects.indexOf(p)+'" aria-label="Abrir '+p.title+'">'+mediaContent+'<span class="media-hint">Ver proyecto <b>↗</b></span></button><div class="project-info"><div><div class="project-title">'+p.title+'</div><div class="project-meta">'+(p.year||'')+'</div></div><div class="project-type">'+(p.label||p.type||'Proyecto')+'</div></div></article>';
      }).join(''):'';
      const entering=grid.querySelector('.project');
      if(entering&&direction){entering.classList.add('project-enter');entering.style.setProperty('--slide-enter',direction>0?'30px':'-30px');requestAnimationFrame(()=>entering.classList.add('is-entering'));window.setTimeout(()=>{entering.classList.remove('project-enter','is-entering');entering.style.removeProperty('--slide-enter')},760)}
      grid.querySelectorAll('.media').forEach(btn=>btn.addEventListener('click',()=>openProject(projects[Number(btn.dataset.index)])));
      const posterObserver=('IntersectionObserver'in window)?new IntersectionObserver((entries,observer)=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const cover=entry.target;startCrossfadeSequence(cover,JSON.parse(decodeURIComponent(cover.dataset.posterClips)));observer.unobserve(cover)})},{rootMargin:'180px 0px'}):null;
      grid.querySelectorAll('[data-poster-clips]').forEach(placeholder=>{const cover=document.createElement('span');cover.className='narrative-cover';cover.setAttribute('aria-label','Previews de las prácticas de Narrativas');cover.dataset.posterClips=placeholder.dataset.posterClips;placeholder.replaceWith(cover);if(posterObserver)posterObserver.observe(cover);else startCrossfadeSequence(cover,JSON.parse(decodeURIComponent(cover.dataset.posterClips)));});
      grid.querySelectorAll('[data-poster-video]').forEach(placeholder=>{const video=document.createElement('video');video.src=placeholder.dataset.posterVideo;video.muted=true;video.playsInline=true;video.preload='auto';video.addEventListener('loadedmetadata',()=>{video.currentTime=Math.min(1.2,video.duration/3)},{once:true});video.addEventListener('seeked',()=>{try{const canvas=document.createElement('canvas');canvas.width=640;canvas.height=360;canvas.getContext('2d').drawImage(video,0,0,640,360);const img=document.createElement('img');img.src=canvas.toDataURL('image/jpeg',.88);img.alt='Fotograma de Donde hubo fuego';placeholder.replaceWith(img)}catch(e){}video.remove()},{once:true});video.addEventListener('error',()=>video.remove(),{once:true})});
      grid.querySelectorAll('.media video').forEach(video=>{video.muted=true;cardVideoObserver?cardVideoObserver.observe(video):video.play().catch(()=>{})});
      grid.querySelectorAll('video[data-preview-start]').forEach(video=>{
        const start=Number(video.dataset.previewStart), end=Number(video.dataset.previewEnd);
        const seekToStart=()=>{if(video.currentTime<start||video.currentTime>=end)video.currentTime=start};
        video.addEventListener('loadedmetadata',seekToStart,{once:true});
        video.addEventListener('timeupdate',()=>{if(video.currentTime>=end){video.currentTime=start;video.play()}});
      });
    }
    function stepProject(direction){
      if(activeProjects.length<2||grid.classList.contains('is-transitioning'))return;
      const current=grid.querySelector('.project');
      currentProjectIndex=(currentProjectIndex+direction+activeProjects.length)%activeProjects.length;
      if(!current||!current.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches){renderProjectSlide(0);return}
      grid.classList.add('is-transitioning');
      const stage=grid.parentElement,from=current.getBoundingClientRect(),box=stage.getBoundingClientRect();
      current.remove();
      renderProjectSlide(0);
      current.classList.add('project-ghost');
      current.style.cssText='position:absolute;left:'+(from.left-box.left)+'px;top:'+(from.top-box.top)+'px;width:'+from.width+'px;pointer-events:none';
      stage.appendChild(current);
      const incoming=grid.querySelector('.project'),timing={duration:650,easing:'cubic-bezier(.32,.72,0,1)',fill:'both'};
      current.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-direction*100)+'%)'}],timing);
      const enter=incoming.animate([{opacity:0,transform:'translateX('+(direction*100)+'%)'},{opacity:1,transform:'translateX(0)'}],timing);
      enter.onfinish=()=>{current.remove();enter.cancel();grid.classList.remove('is-transitioning')};
    }
    function closeProjectDetail(returnToProjects=false){
      const token=++detailCloseToken;
      const collapse=()=>{
        if(token!==detailCloseToken||!detail.classList.contains('is-open'))return;
        detail.classList.remove('is-open');
        const cleanup=()=>{
          if(token!==detailCloseToken||detail.classList.contains('is-open'))return;
          detailInner.innerHTML='';
          detail.dataset.project='';
          detail.removeEventListener('transitionend',onTransitionEnd);
        };
        const onTransitionEnd=event=>{
          if(event.target===detail&&event.propertyName==='grid-template-rows')cleanup();
        };
        detail.addEventListener('transitionend',onTransitionEnd);
        window.setTimeout(cleanup,700);
      };
      if(returnToProjects){
        const projects=document.querySelector('#proyectos');
        const targetY=projects.getBoundingClientRect().top+window.scrollY-24;
        let finished=false;
        const finish=()=>{
          if(finished)return;
          finished=true;
          window.removeEventListener('scrollend',finish);
          collapse();
        };
        window.addEventListener('scrollend',finish,{once:true});
        window.scrollTo({top:targetY,behavior:'smooth'});
        window.setTimeout(finish,1400);
      }else collapse();
    }
    function openFromFilm(work){
      const project=projects.find(p=>p.title===work||(p.scenes&&p.scenes.some(x=>x.title===work)));
      if(!project)return;
      document.querySelector('.filter.active').classList.remove('active');
      document.querySelector('.filter[data-filter="Todos"]').classList.add('active');
      render('Todos');
      currentProjectIndex=activeProjects.indexOf(project);
      renderProjectSlide(0);
      const scene=project.title===work?null:project.scenes.find(x=>x.title===work);
      openProject(project,!scene);
      if(scene){showShort(scene,project);requestAnimationFrame(()=>detail.scrollIntoView({behavior:'smooth',block:'start'}))}
    }
    function openProject(p,scroll=true,force=false){
      if(!force&&detail.classList.contains('is-open')&&detail.dataset.project===p.title){closeProjectDetail(true);return}
      detailCloseToken++;
      activeGallery=[];
      let content='';
      if(p.scenes){
        content='<div class="project-detail-head"><div class="project-detail-heading"><h2>'+p.title+'</h2><p>'+p.description+'</p><p class="project-meta">'+p.year+'</p></div></div><div class="narrative-scenes">'+p.scenes.map((scene,i)=>'<div class="scene-item"><h3>'+scene.title+'</h3>'+(scene.roles?'<p class="project-meta">'+scene.roles+'</p>':'')+'<button class="scene-preview" data-scene-index="'+i+'" aria-label="Ver en YouTube: '+scene.title+'"><span class="scene-preview-media"></span><span class="scene-preview-label">Ver en YouTube</span></button></div>').join('')+'</div>';
      }else if(p.gallery){
        activeGallery=p.gallery;
        content='<div class="project-detail-head"><div class="project-detail-heading"><h2>'+p.title+'</h2><p>'+p.description+'</p><p class="project-meta">'+p.year+'</p></div></div><div class="photo-gallery'+(p.title==='Sfera con Sfera'?' sfera-gallery':p.title==='Suso Sánchez · 25 años de música'?' suso-gallery':'')+'">'+p.gallery.map((src,i)=>'<img data-src="'+src+'" width="'+photoSizes[src]?.[0]+'" height="'+photoSizes[src]?.[1]+'" alt="'+p.title+', fotografía '+(i+1)+'" loading="lazy" decoding="async" tabindex="0" role="button" aria-label="Ampliar fotografía '+(i+1)+' de '+p.gallery.length+'">').join('')+'</div>';
      }else if(p.src||p.title==='En los 90'){
        content='<div class="project-detail-head"><div class="project-detail-heading"><h2>'+p.title+'</h2>'+(p.story||'<p>'+p.description+'</p>')+'<p class="project-meta">'+(p.year||'')+'</p></div></div>';
        if(p.title==='En los 90'){
          content+='<div class="narrative-scenes videoclip-players"><div class="scene-item videoclip-player"><h3>En el canal de Venturi</h3><p class="project-meta">Videoclip oficial</p><button class="scene-preview videoclip-preview" aria-label="Ver en YouTube: En los 90"><span class="scene-preview-media"><video src="'+p.preview+'" poster="'+(p.previewPoster||'')+'" muted playsinline autoplay loop preload="auto"></video></span><span class="scene-preview-label">Ver en YouTube</span></button></div></div>';
        }else{
          content+=(p.type==='Video'?'<video src="'+p.src+'" controls autoplay playsinline style="width:100%;max-height:76vh;display:block"></video>':'<img src="'+p.src+'" alt="'+p.title+'" style="max-width:100%;display:block">');
          if(p.externalUrl)content+='<p style="margin-top:20px"><a class="text-link" href="'+p.externalUrl+'" target="_blank" rel="noopener noreferrer">Ver videoclip en YouTube ↗</a></p>';
        }
      }else{return}
      const videoProject=!!p.scenes||p.type==='Video';
      content+='<div class="project-detail-footer"><button class="project-detail-close'+(videoProject?' is-video-close':'')+'" type="button" aria-label="'+(videoProject?'Cerrar vídeo y volver a los proyectos':'Cerrar proyecto y volver a la lista')+'" title="'+(videoProject?'Cerrar vídeo':'Volver a los proyectos')+'">'+(videoProject?'<svg class="ui-icon ui-icon-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6.500C10 9.500 13.500 14 18.500 18M18 5.500C15 10 10.500 13.500 5.500 18.500"/></svg>':'<svg class="ui-icon ui-icon-up" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.600 20C11.400 15.500 12.900 10 12 4.500M6 10.500C8.800 9 10.800 6.800 12 4c1.200 3 3.200 5 6.200 6.200"/></svg>')+'</button></div>';
      detailInner.innerHTML=content;
      // Suso: filas de distinto tamaño, como los momentos de un concierto
      const show=detailInner.querySelector('.suso-gallery');
      if(show){
        const imgs=[...show.querySelectorAll('img')];
        [1,3,2,4,2,3,4,2].reduce((start,count)=>{
          const row=document.createElement('div');row.className='set-row';
          imgs.slice(start,start+count).forEach((img,i)=>{
            const shot=document.createElement('figure');shot.className='shot';shot.dataset.n=String(start+i+1).padStart(2,'0');
            shot.appendChild(img);row.appendChild(shot);
          });
          if(row.children.length)show.appendChild(row);
          return start+count;
        },0);
      }
      const album=detailInner.querySelector('.sfera-gallery');
      if(album){
        album.querySelectorAll('img').forEach(img=>{
          const print=document.createElement('figure');
          print.className='print';
          img.replaceWith(print);print.appendChild(img);
          print.addEventListener('click',e=>{if(e.target===print)img.click()});
        });
        const seen=new IntersectionObserver(entries=>entries.filter(e=>e.isIntersecting).forEach((e,i)=>{seen.unobserve(e.target);setTimeout(()=>e.target.classList.add('is-in'),i*110)}),{rootMargin:'0px 0px -5% 0px'});
        album.querySelectorAll('.print').forEach(el=>seen.observe(el));
      }
      if(p.gallery){
        const galleryImages=detailInner.querySelectorAll('.photo-gallery img[data-src]');
        if('IntersectionObserver' in window){
          const galleryObserver=new IntersectionObserver((entries,observer)=>{
            entries.forEach(entry=>{
              if(!entry.isIntersecting)return;
              const img=entry.target;
              img.addEventListener('load',()=>img.classList.add('is-loaded'),{once:true});
              img.addEventListener('error',()=>img.classList.add('is-loaded'),{once:true});
              img.src=img.dataset.src;
              observer.unobserve(img);
            });
          },{rootMargin:'420px 0px'});
          galleryImages.forEach(img=>galleryObserver.observe(img));
        }else{
          galleryImages.forEach(img=>{
            img.addEventListener('load',()=>img.classList.add('is-loaded'),{once:true});
            img.addEventListener('error',()=>img.classList.add('is-loaded'),{once:true});
            img.src=img.dataset.src;
          });
        }
      }
      watchTitles(detailInner);
      detail.dataset.project=p.title;
      detail.classList.add('is-open');
      detail.querySelector('.project-detail-close').addEventListener('click',()=>closeProjectDetail(true));
      if(p.scenes){
        const scenePreviewObserver=('IntersectionObserver'in window)?new IntersectionObserver((entries)=>{entries.forEach(entry=>{const video=entry.target;if(entry.isIntersecting){if(!video.src){video.src=video.dataset.src;video.load()}video.play().catch(()=>{})}else video.pause()})},{rootMargin:'180px 0px'}):null;
        detail.querySelectorAll('.scene-preview').forEach(button=>{
          const scene=p.scenes[Number(button.dataset.sceneIndex)],media=button.querySelector('.scene-preview-media');
          if(scene.previewSegments){const cover=document.createElement('span');cover.className='scene-preview-still';cover.textContent=scene.title;media.appendChild(cover)}
          else if(scene.preview){const video=document.createElement('video');video.dataset.src=scene.preview;video.muted=true;video.autoplay=true;video.loop=true;video.playsInline=true;video.preload='none';media.appendChild(video);if(scenePreviewObserver)scenePreviewObserver.observe(video);else{video.src=video.dataset.src;video.play().catch(()=>{})}}
          else{const thumbnail=document.createElement('img');thumbnail.src='https://img.youtube.com/vi/'+scene.youtubeId+'/hqdefault.jpg';thumbnail.alt='Portada de YouTube: '+scene.title;thumbnail.loading='lazy';thumbnail.decoding='async';media.appendChild(thumbnail)}
          button.addEventListener('click',()=>showShort(scene,p));
        });
      }
      // Tarjeta del videoclip: muestra la preview y, al pulsarla, carga el vídeo de YouTube
      detail.querySelectorAll('.videoclip-preview').forEach(button=>{
        const video=button.querySelector('video');video.muted=true;video.play().catch(()=>{});
        button.addEventListener('click',()=>{
          const holder=document.createElement('div');holder.className='videoclip-player-media';
          holder.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+p.youtubeId+'?rel=0&autoplay=1&playsinline=1" title="En los 90 · Venturi en YouTube" allow="autoplay; encrypted-media; picture-in-picture; web-share; clipboard-write" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
          button.replaceWith(holder);
        });
      });
      if(p.gallery){
        detail.querySelectorAll('.photo-gallery img').forEach((img,i)=>{
          img.addEventListener('click',()=>{activeGallery=p.gallery;showPhoto(i)});
          img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activeGallery=p.gallery;showPhoto(i)}});
        });
      }
      if(scroll)requestAnimationFrame(()=>detail.scrollIntoView({behavior:'smooth',block:'start'}));
    }
    function showShort(scene,project){
      detailCloseToken++;
      detailInner.innerHTML='<div class="project-detail-head"><div class="project-detail-heading"><span class="eyebrow">Prácticas de Narrativas</span><h2>'+project.title+'</h2></div></div><div class="detail-player"><button class="detail-back" type="button"><svg class="ui-icon ui-icon-left" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12.6C15.5 11.4 10 12.9 4.5 12M10.5 6C9 8.800 6.800 10.800 4 12c3 1.200 5 3.200 6.200 6.200"/></svg> Volver a las escenas</button><h3>'+scene.title+'</h3>'+(scene.roles?'<p class="project-meta">'+scene.roles+'</p>':'')+'<div class="detail-youtube-player"><iframe src="https://www.youtube-nocookie.com/embed/'+scene.youtubeId+'?rel=0" title="'+scene.title+' · Prácticas de Narrativas" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></div><div class="project-detail-footer"><button class="project-detail-close" type="button" aria-label="Cerrar proyecto y volver a la lista" title="Volver a los proyectos"><svg class="ui-icon ui-icon-up" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.600 20C11.400 15.500 12.900 10 12 4.500M6 10.500C8.800 9 10.800 6.800 12 4c1.200 3 3.200 5 6.200 6.200"/></svg></button></div>';
      watchTitles(detailInner);
      detail.querySelector('.project-detail-close').addEventListener('click',closeProjectDetail);
      detail.querySelector('.detail-back').addEventListener('click',()=>openProject(project,false,true));
    }
    let photoReturnFocus=null,photoTransitionToken=0,photoTouchStart=null,photoIsTransitioning=false;
    const photoPreloads=new Map();
    function preloadPhoto(src){
      if(photoPreloads.has(src))return photoPreloads.get(src);
      const promise=new Promise((resolve,reject)=>{
        const img=new Image();
        img.onload=()=>{if(img.decode)img.decode().then(()=>resolve(img)).catch(()=>resolve(img));else resolve(img)};
        img.onerror=reject;
        img.src=src;
        if(img.complete&&img.naturalWidth){if(img.decode)img.decode().then(()=>resolve(img)).catch(()=>resolve(img));else resolve(img)}
      }).catch(error=>{photoPreloads.delete(src);throw error});
      photoPreloads.set(src,promise);
      return promise;
    }
    function warmPhotoNeighbors(index){
      if(activeGallery.length<2)return;
      [index+1,index-1].forEach(offset=>{const src=activeGallery[(index+offset+activeGallery.length)%activeGallery.length];preloadPhoto(src).catch(()=>{})});
    }
    async function showPhoto(index,direction=0){
      if(!activeGallery.length||photoIsTransitioning)return;
      const nextIndex=(index+activeGallery.length)%activeGallery.length;
      const src=activeGallery[nextIndex];
      const isNavigation=direction!==0&&photoViewer.classList.contains('open')&&photoViewerImage.classList.contains('is-visible');
      const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const token=++photoTransitionToken;
      if(isNavigation)photoIsTransitioning=true;
      try{
        await preloadPhoto(src);
        if(token!==photoTransitionToken)return;
        if(isNavigation&&!reducedMotion){
          const outgoing=photoViewerImage.cloneNode(false);
          outgoing.removeAttribute('id');
          outgoing.removeAttribute('class');
          outgoing.className='photo-viewer-outgoing '+(direction>0?'photo-exit-next':'photo-exit-prev');
          outgoing.src=photoViewerImage.currentSrc||photoViewerImage.src;
          outgoing.alt='';
          photoViewer.appendChild(outgoing);
          photoViewerImage.classList.remove('is-visible','photo-enter-next','photo-enter-prev');
          photoViewerImage.src=src;
          await photoViewerImage.decode();
          if(token!==photoTransitionToken){outgoing.remove();return}
          photoViewerImage.alt=`Fotografía ${nextIndex+1} de ${activeGallery.length}`;
          photoViewerCount.textContent=`${nextIndex+1} / ${activeGallery.length}`;
          photoViewerImage.classList.add(direction>0?'photo-enter-next':'photo-enter-prev');
          await new Promise(resolve=>{
            let ended=0;
            const finish=()=>{ended++;if(ended===2)resolve()};
            photoViewerImage.addEventListener('animationend',finish,{once:true});
            outgoing.addEventListener('animationend',finish,{once:true});
          });
          if(token!==photoTransitionToken){outgoing.remove();return}
          photoViewerImage.classList.remove('photo-enter-next','photo-enter-prev');
          photoViewerImage.classList.add('is-visible');
          outgoing.remove();
          activePhotoIndex=nextIndex;
        }else{
          photoViewerImage.classList.remove('is-visible','photo-enter-next','photo-enter-prev');
          photoViewerImage.src=src;
          await photoViewerImage.decode();
          if(token!==photoTransitionToken)return;
          activePhotoIndex=nextIndex;
          photoViewerImage.alt=`Fotografía ${nextIndex+1} de ${activeGallery.length}`;
          photoViewerCount.textContent=`${nextIndex+1} / ${activeGallery.length}`;
          photoViewerImage.classList.add('is-visible');
        }
        const opening=!photoViewer.classList.contains('open');
        if(opening)photoReturnFocus=document.activeElement;
        lightbox.classList.add('open');document.body.style.overflow='hidden';
        photoViewer.classList.add('open');photoViewer.setAttribute('aria-hidden','false');
        if(opening)requestAnimationFrame(()=>document.querySelector('.photo-viewer-close').focus({preventScroll:true}));
        warmPhotoNeighbors(activePhotoIndex);
      }catch(error){
        if(token===photoTransitionToken)console.warn('No se pudo cargar la fotografía:',error);
      }finally{
        if(token===photoTransitionToken)photoIsTransitioning=false;
      }
    }
    function stepPhoto(direction){showPhoto(activePhotoIndex+direction,direction)}
    function closePhoto(){const wasOpen=photoViewer.classList.contains('open');photoTransitionToken++;photoIsTransitioning=false;photoViewer.querySelectorAll('.photo-viewer-outgoing').forEach(img=>img.remove());photoViewerImage.classList.remove('is-visible','photo-enter-next','photo-enter-prev');photoViewer.classList.remove('open');photoViewer.setAttribute('aria-hidden','true');photoViewerImage.removeAttribute('src');lightbox.classList.remove('open');document.body.style.overflow='';if(wasOpen)photoReturnFocus?.focus({preventScroll:true})}
    function closeLightbox(){closePhoto();activeGallery=[];document.body.style.overflow=''}
    document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');b.classList.add('active');render(b.dataset.filter)}));document.querySelector('.project-arrow-prev').addEventListener('click',()=>stepProject(-1));document.querySelector('.project-arrow-next').addEventListener('click',()=>stepProject(1));
    photoViewer.addEventListener('touchstart',e=>{if(e.touches.length===1)photoTouchStart={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
    photoViewer.addEventListener('touchend',e=>{if(!photoTouchStart||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-photoTouchStart.x,dy=e.changedTouches[0].clientY-photoTouchStart.y;photoTouchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)stepPhoto(dx<0?1:-1)},{passive:true});
    document.querySelector('.close').addEventListener('click',closePhoto);document.querySelector('.photo-viewer-close').addEventListener('click',closePhoto);document.querySelector('.photo-nav.prev').addEventListener('click',()=>stepPhoto(-1));document.querySelector('.photo-nav.next').addEventListener('click',()=>stepPhoto(1));lightbox.addEventListener('click',e=>{if(e.target===lightbox)closePhoto()});document.addEventListener('keydown',e=>{if(photoViewer.classList.contains('open')){if(e.key==='Tab'){e.preventDefault();const b=[...photoViewer.querySelectorAll('button')].filter(x=>x.offsetParent);b[(b.indexOf(document.activeElement)+(e.shiftKey?-1:1)+b.length)%b.length]?.focus()}if(e.key==='Escape')closePhoto();else if(e.key==='ArrowLeft')stepPhoto(-1);else if(e.key==='ArrowRight')stepPhoto(1)}else if(e.key==='Escape')closePhoto()});document.querySelector('#year').textContent=new Date().getFullYear();const tickers=[...document.querySelectorAll('.ticker,.film')];let tickerFrame=0;window.addEventListener('resize',()=>moveTicker());document.querySelectorAll('button.film-frame').forEach(f=>f.addEventListener('click',()=>openFromFilm(f.dataset.work)));window.addEventListener('resize',()=>moveTicker());function moveTicker(){tickers.forEach(ticker=>{const inner=ticker.querySelector('.ticker-inner,.film-track');if(!inner)return;const half=inner.scrollWidth/2;const distance=half?(((window.scrollY*(ticker.classList.contains('coin-film')?.34:.22)+(ticker.stripOffset||0))%half)+half)%half:0;inner.style.transform=`translate3d(${-distance}px,0,0)`;if(ticker.classList.contains('coin-film'))inner.querySelectorAll('.coin-window img').forEach((img,i)=>img.style.setProperty('--coin-roll',`${(window.scrollY+(ticker.stripOffset||0)*3)*(i%3===0?1.8:i%3===1?1.25:1.55)}deg`))});tickerFrame=0}window.addEventListener('scroll',()=>{if(!tickerFrame)tickerFrame=requestAnimationFrame(moveTicker)},{passive:true});moveTicker();
const titleObserverPending=new WeakMap();
const titleObserver=('IntersectionObserver'in window)?new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    const el=entry.target;
    const visible=entry.isIntersecting;
    const pending=titleObserverPending.get(el);
    if(pending)clearTimeout(pending);
    // Un pequeño margen evita invertir una transición por microcambios del scroll.
    // La moneda necesita más tiempo porque su entrada incluye un giro largo.
    const delay=el.matches('#seis-pelas h2')?260:90;
    const timer=setTimeout(()=>{
      if(!el.isConnected){titleObserverPending.delete(el);return}
      if(el.matches('.work-heading,.about-heading,.contact-intro')){
        el.classList.toggle('is-visible',visible);
        const heading=el.querySelector('h2');
        if(heading)heading.classList.toggle('title-in',visible);
        if(el.matches('.work-heading'))el.querySelector('.projector-art')?.classList.toggle('title-in',visible);
      }else{
        el.classList.toggle('title-in',visible);
        if(el.matches('#seis-pelas h2'))el.closest('.sixpelas')?.classList.toggle('coin-in',visible);
      }
      titleObserverPending.delete(el);
    },delay);
    titleObserverPending.set(el,timer);
  });
},{threshold:0,rootMargin:'0px 0px -28% 0px'}):null;function watchTitles(root=document){root.querySelectorAll('.work-heading,.about-heading,.contact-intro,.sixpelas h2,.project-detail-heading h2,.detail-player h3,.project-detail-heading .eyebrow').forEach(el=>{if(titleObserver)titleObserver.observe(el);else if(el.matches('.work-heading,.about-heading,.contact-intro')){el.classList.add('is-visible');const heading=el.querySelector('h2');if(heading)heading.classList.add('title-in');if(el.matches('.work-heading'))el.querySelector('.projector-art')?.classList.add('title-in')}else{el.classList.add('title-in');if(el.matches('#seis-pelas h2'))el.closest('.sixpelas')?.classList.add('coin-in')}})}watchTitles();
/* El título de portada aparece en cuanto asoma: en móvil queda bajo la foto y no debe esperar al desplazamiento */
const coverTitle=document.querySelector('h1');
if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>coverTitle.classList.toggle('title-in',entry.isIntersecting)).observe(coverTitle);else coverTitle.classList.add('title-in');
const sixPelasVideo=document.querySelector('#seis-pelas .sixpelas-backdrop video');
if(sixPelasVideo){
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const videoObserver=('IntersectionObserver'in window)?new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting&&!reducedMotion){
        if(!sixPelasVideo.src){sixPelasVideo.src=sixPelasVideo.dataset.src;sixPelasVideo.load()}
        const playPromise=sixPelasVideo.play();
        if(playPromise&&playPromise.catch)playPromise.catch(()=>{});
      }else{
        sixPelasVideo.pause();
      }
    });
  },{rootMargin:'300px 0px',threshold:0}):null;
  if(videoObserver)videoObserver.observe(sixPelasVideo);
  else if(!reducedMotion){sixPelasVideo.src=sixPelasVideo.dataset.src;sixPelasVideo.play().catch(()=>{})}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)sixPelasVideo.pause();else if(videoObserver&&sixPelasVideo.getBoundingClientRect().top<window.innerHeight&&sixPelasVideo.getBoundingClientRect().bottom>0)sixPelasVideo.play().catch(()=>{})});
}
render();
  
document.querySelectorAll('a.coin-link').forEach(link=>link.addEventListener('click',event=>{
  const ua=navigator.userAgent,android=/Android/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  if(!android&&!ios)return;
  event.preventDefault();
  const path=link.href.replace(/^https?:\/\//,'');
  if(android){window.location.href='intent://'+path+'#Intent;package=com.google.android.youtube;scheme=https;S.browser_fallback_url='+encodeURIComponent(link.href)+';end';return}
  let left=false;
  const mark=()=>{if(document.hidden)left=true};
  document.addEventListener('visibilitychange',mark);
  window.location.href='youtube://'+path;
  setTimeout(()=>{document.removeEventListener('visibilitychange',mark);if(!left)window.location.href=link.href},1500);
}));
const aboutPhotos=["media/variopintas/1.webp", "media/variopintas/2.webp", "media/variopintas/3.webp", "media/variopintas/4.webp", "media/variopintas/5.webp"];
document.querySelectorAll('.memo').forEach(card=>card.addEventListener('click',()=>{activeGallery=aboutPhotos;showPhoto(Number(card.dataset.photo))}));
const board=document.querySelector('.about-board');
if('IntersectionObserver'in window)new IntersectionObserver(e=>board.classList.toggle('in',e[0].isIntersecting),{threshold:.15}).observe(board);else board.classList.add('in');
document.querySelectorAll('a.youtube-link').forEach(link=>{
  link.addEventListener('click',event=>{
    if(!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    event.preventDefault();
    let appOpened=false;
    const markOpened=()=>{if(document.hidden) appOpened=true;};
    document.addEventListener('visibilitychange',markOpened);
    if(/Android/i.test(navigator.userAgent)){
      window.location.href='intent://www.youtube.com/@rafaelsinjesus#Intent;package=com.google.android.youtube;scheme=https;end';
    }else{
      window.location.href='youtube://www.youtube.com/@rafaelsinjesus';
    }
    setTimeout(()=>{
      document.removeEventListener('visibilitychange',markOpened);
      if(!appOpened) window.location.href=link.href;
    },1000);
  });
});
document.querySelectorAll('a.instagram-link').forEach(link=>{
  link.addEventListener('click',event=>{
    if(!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    const username=link.href.match(/instagram\.com\/([^/?#]+)/i)?.[1];
    if(!username) return;
    event.preventDefault();
    let appOpened=false;
    const markOpened=()=>{if(document.hidden) appOpened=true;};
    document.addEventListener('visibilitychange',markOpened);
    window.location.href='instagram://user?username='+encodeURIComponent(username);
    setTimeout(()=>{
      document.removeEventListener('visibilitychange',markOpened);
      if(!appOpened) window.location.href=link.href;
    },900);
  });
});

document.querySelectorAll('[data-copy-phone]').forEach(button=>button.addEventListener('click',async()=>{const number=button.dataset.copyPhone;try{await navigator.clipboard.writeText(number)}catch(error){const field=document.createElement('textarea');field.value=number;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();try{document.execCommand('copy')}catch(e){}field.remove()}button.classList.add('is-copied');const original=button.innerHTML;button.querySelector('span').textContent='¡Copiado!';setTimeout(()=>{button.classList.remove('is-copied');button.innerHTML=original},1500)}));

/* Sonidos propios para los dibujos interactivos */
let fxAudio;
function fxTone(freq,start,length,volume,type){
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
  fxAudio=fxAudio||new Ctx();if(fxAudio.state==='suspended')fxAudio.resume();
  const t=fxAudio.currentTime+start,osc=fxAudio.createOscillator(),gain=fxAudio.createGain();
  osc.type=type;osc.frequency.setValueAtTime(freq,t);
  gain.gain.setValueAtTime(volume,t);gain.gain.exponentialRampToValueAtTime(.001,t+length);
  osc.connect(gain).connect(fxAudio.destination);osc.start(t);osc.stop(t+length);
}
const fxCoin=()=>{fxTone(1975,0,.45,.12,'sine');fxTone(2637,.07,.6,.1,'sine')};

const fxSounds={
  '.projector-art':new Audio('media/sonidos/proyector.mp4?v=20261231-2'),
  '.idea-bulb':new Audio('media/sonidos/bombilla.mp4?v=20261231-2'),
  '.about-pen':new Audio('media/sonidos/boli%201.mp4?v=20261231-2')
};
Object.values(fxSounds).forEach(audio=>{audio.preload='auto';audio.volume=.75});
function fxPlay(el){
  const audio=Object.entries(fxSounds).find(([selector])=>el.matches(selector))?.[1];
  if(!audio)return;
  audio.pause();
  try{audio.currentTime=0}catch(error){}
  const playback=audio.play();
  if(playback?.catch)playback.catch(error=>console.warn('No se pudo reproducir el sonido:',error));
}
/* Dibujos que se pueden pulsar */
const fxMoves=matchMedia('(prefers-reduced-motion:no-preference)');
function fxButton(el,action){
  if(!el)return;
  el.addEventListener('click',action);
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action()}});
}
document.querySelectorAll('.doodle').forEach(el=>fxButton(el,()=>{
  if(el.matches('.about-pen')){fxPlay(el);penPress(!penForward);penMove(!penForward,120);return}
  const on=!el.classList.toggle('off');el.setAttribute('aria-pressed',on);fxPlay(el);
  if(!fxMoves.matches)return;
  el.animate([{scale:1},{scale:.84},{scale:1.1},{scale:1}],{duration:320,easing:'ease-out'});
}));
/* Cuerda de la portada: el pomo tiene peso, la cuerda se estira, se dobla y rebota */
(()=>{
const cord=document.querySelector('.pull-cord');if(!cord)return;
const root=document.documentElement,knob=cord.querySelector('.cord-knob'),tag=cord.querySelector('.cord-tag'),paths=cord.querySelectorAll('.cord-rope path');
window.focoListo=true;root.classList.add('foco');
function toggle(){
  const on=root.classList.toggle('luz');
  cord.setAttribute('aria-pressed',on);
  cord.setAttribute('aria-label','Tirar de la cuerda para '+(on?'apagar':'encender')+' la luz');
  fxTone(on?1250:820,0,.045,.1,'square');fxTone(on?620:410,.07,.05,.08,'square');
}
/* x, y: desplazamiento del pomo. bend: centro de la cuerda, que va con retraso. lag: la etiqueta, más aún */
const p={x:0,y:0,vx:0,vy:0,bend:0,vbend:0,lag:0,vlag:0};
let drag=null,tapping=false,clicked=false,frame=0,last=0;
function draw(){
  const end=cord.offsetHeight-16,top=-90,midY=(top+end+p.y)/2;
  const d=`M28 ${top}Q${(28+p.bend).toFixed(2)} ${midY.toFixed(2)} ${(28+p.x).toFixed(2)} ${(end+p.y).toFixed(2)}`;
  paths.forEach(path=>path.setAttribute('d',d));
  const tilt=-Math.atan2(p.x-p.bend*.5,(end+p.y-top)/2)*57.3*.9;
  knob.style.translate=p.x.toFixed(2)+'px '+p.y.toFixed(2)+'px';
  knob.style.rotate=tilt.toFixed(2)+'deg';
  tag.style.translate=`calc(-50% + ${(p.x+(p.lag-p.x)*.5).toFixed(2)}px) ${p.y.toFixed(2)}px`;
  tag.style.rotate=(-3+(p.x-p.lag)*.9).toFixed(2)+'deg';
}
function step(dt){
  if(!drag){
    /* vertical: muelle con un poco de rebote; lateral: péndulo que se va calmando */
    const target=tapping?40:0;
    p.vy+=((target-p.y)*(tapping?380:300)-p.vy*(tapping?30:13))*dt;p.y+=p.vy*dt;
    p.vx+=(-p.x*42-p.vx*1.9)*dt;p.x+=p.vx*dt;
    if(tapping&&p.y>30){tapping=false;toggle();p.vx+=55}
  }
  p.vbend+=((p.x*.5-p.bend)*190-p.vbend*9)*dt;p.bend+=p.vbend*dt;
  p.vlag+=((p.x-p.lag)*90-p.vlag*6)*dt;p.lag+=p.vlag*dt;
}
function loop(now){
  let dt=Math.min(.05,(now-(last||now-16))/1000);last=now;
  for(;dt>0;dt-=1/240)step(Math.min(dt,1/240));
  draw();
  const energy=Math.abs(p.x)+Math.abs(p.y)+Math.abs(p.bend)+Math.abs(p.lag)+(Math.abs(p.vx)+Math.abs(p.vy)+Math.abs(p.vbend)+Math.abs(p.vlag))*.05;
  if(drag||tapping||energy>.25)frame=requestAnimationFrame(loop);
  else{for(const k in p)p[k]=0;draw();frame=0;last=0}
}
const run=()=>{if(!frame){last=0;frame=requestAnimationFrame(loop)}};
const tug=()=>{if(!fxMoves.matches){toggle();return}tapping=true;run()};
cord.addEventListener('pointerdown',e=>{
  if(e.button)return;
  clicked=false;tapping=false;
  drag={px:e.clientX,py:e.clientY,x:p.x,y:p.y,t:e.timeStamp,moved:0,fired:false};
  cord.setPointerCapture(e.pointerId);if(fxMoves.matches)run();
});
cord.addEventListener('pointermove',e=>{
  if(!drag)return;
  const dx=e.clientX-drag.px,dy=e.clientY-drag.py,dt=Math.max(8,e.timeStamp-drag.t)/1000;drag.t=e.timeStamp;
  drag.moved=Math.max(drag.moved,Math.hypot(dx,dy));
  /* cuanto más se estira, más cuesta */
  const x=Math.max(-44,Math.min(44,drag.x+dx*.7)),raw=drag.y+dy,y=raw>0?72*(1-Math.exp(-raw/68)):raw*.18;
  p.vx=(x-p.x)/dt*.35;p.vy=(y-p.y)/dt*.35;p.x=x;p.y=y;
  if(!drag.fired&&y>32){drag.fired=true;toggle()}
});
function release(cancelled){
  if(!drag)return;
  const {moved,fired}=drag;drag=null;clicked=true;
  if(!cancelled&&!fired&&moved<8)tug();
  else if(fxMoves.matches){p.vx=Math.max(-220,Math.min(220,p.vx));p.vy=Math.max(-400,Math.min(400,p.vy));run()}
  if(!fxMoves.matches){for(const k in p)p[k]=0;draw()}
}
cord.addEventListener('pointerup',()=>release(false));
cord.addEventListener('pointercancel',()=>release(true));
/* teclado y lectores de pantalla */
cord.addEventListener('click',e=>{if(clicked&&e.detail){clicked=false;return}clicked=false;tug()});
draw();addEventListener('resize',draw);
/* un empujoncito al entrar, para que se vea que cuelga */
window.setTimeout(()=>{if(fxMoves.matches&&!drag){p.vx+=110;run()}},1100);
})();
/* El boli dibuja la R del icono de la web. Un único avance (0 a 1) mueve la punta y la tinta:
   el primer tramo lleva la punta, sin tinta, al inicio de la letra; el resto escribe y vuelve al sitio. */
const penHand=document.querySelector('.pen-hand'),penLine=document.querySelector('.pen-scribble'),pen=penHand.closest('.about-pen');
const penLength=penLine.getTotalLength(),penRest={x:74.5,y:174},penStart=penLine.getPointAtLength(0),PEN_LIFT=.16;
let penFrame=0,penTimer=0,penProgress=0,penForward=false;
const penEase=k=>k<.5?2*k*k:1-(2-2*k)**2/2;
function penShow(progress){
  penProgress=progress;
  let point,ink=0;
  if(progress<PEN_LIFT){
    const k=penEase(progress/PEN_LIFT);
    point={x:penRest.x+(penStart.x-penRest.x)*k,y:penRest.y+(penStart.y-penRest.y)*k-Math.sin(k*Math.PI)*16};
  }else{
    ink=(progress-PEN_LIFT)/(1-PEN_LIFT);
    point=penLine.getPointAtLength(ink*penLength);
  }
  penHand.setAttribute('transform',`translate(${point.x-penRest.x} ${point.y-penRest.y})`);
  penLine.style.opacity=ink?1:0;penLine.style.strokeDashoffset=1-ink;
}
function penStop(){clearTimeout(penTimer);cancelAnimationFrame(penFrame)}
/* El pulsador se queda hundido mientras la letra está escrita, como en un boli de verdad */
function penPress(down){pen.classList.toggle('pressed',down);pen.setAttribute('aria-pressed',down)}
function penReset(){penStop();penForward=false;penPress(false);penShow(0)}
/* forward escribe; si no, deshace el mismo recorrido */
function penMove(forward,wait){
  penStop();penForward=forward;
  const end=forward?1:0;
  if(!fxMoves.matches){penPress(forward);penShow(end);return}
  penTimer=setTimeout(()=>{
    const from=penProgress,time=(forward?2600:1800)*Math.abs(end-from);
    let start;
    penPress(forward);
    const step=now=>{
      start??=now;
      const k=time?Math.min(1,(now-start)/time):1;
      penShow(from+(end-from)*k);
      if(k<1)penFrame=requestAnimationFrame(step);
    };
    penFrame=requestAnimationFrame(step);
  },wait);
}
penShow(0);
const penTitle=document.querySelector('.about-title-line h2');
let penSeen=false;
function penWatch(){const seen=penTitle.classList.contains('title-in');if(seen===penSeen)return;penSeen=seen;seen?penMove(true,900):penReset()}
new MutationObserver(penWatch).observe(penTitle,{attributes:true,attributeFilter:['class']});penWatch();
const fxMark=document.querySelector('.sixpelas-mark');
fxButton(fxMark,()=>{
  const img=fxMark.querySelector('img');if(img.getAnimations().length)return;fxCoin();
  if(fxMoves.matches)img.animate([{transform:'perspective(500px) translateY(0) rotateY(0)'},{transform:'perspective(500px) translateY(-38px) rotateY(540deg)',offset:.5},{transform:'perspective(500px) translateY(0) rotateY(1080deg)'}],{duration:900,easing:'ease-in-out'});
});

/* Carretes: se arrastran con el dedo y se mueven con la rueda del ratón */
document.querySelectorAll('.film').forEach(strip=>{
  const calm=matchMedia('(prefers-reduced-motion:reduce)');
  let target=0,frame=0,pointer=null,startX=0,startY=0,lastX=0,lastTime=0,speed=0,dragging=false,dragged=false;
  strip.stripOffset=0;
  function glide(){
    const gap=target-strip.stripOffset;
    strip.stripOffset=Math.abs(gap)<.5||calm.matches?target:strip.stripOffset+gap*.18;
    moveTicker();
    frame=strip.stripOffset===target?0:requestAnimationFrame(glide);
  }
  const run=()=>{if(!frame)frame=requestAnimationFrame(glide)};
  strip.addEventListener('wheel',e=>{
    if(e.ctrlKey)return; // zoom del navegador
    e.preventDefault();
    const unit=e.deltaMode===1?32:e.deltaMode===2?strip.clientWidth:1;
    target+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*unit;run();
  },{passive:false});
  strip.addEventListener('pointerdown',e=>{
    dragged=false;
    if(e.pointerType==='mouse'||!e.isPrimary)return;
    pointer=e.pointerId;startX=lastX=e.clientX;startY=e.clientY;lastTime=e.timeStamp;speed=0;dragging=false;
    target=strip.stripOffset; // un toque frena la inercia
  });
  strip.addEventListener('pointermove',e=>{
    if(e.pointerId!==pointer)return;
    if(!dragging){
      const x=Math.abs(e.clientX-startX);
      if(x<8||x<Math.abs(e.clientY-startY))return;
      dragging=dragged=true;strip.setPointerCapture(pointer);
    }
    const step=lastX-e.clientX;
    speed=step/Math.max(1,e.timeStamp-lastTime);lastX=e.clientX;lastTime=e.timeStamp;
    target+=step;strip.stripOffset=target;moveTicker();
  });
  const release=e=>{
    if(e.pointerId!==pointer)return;
    if(dragging&&e.timeStamp-lastTime<80&&!calm.matches){target+=speed*220;run()}
    pointer=null;dragging=false;
  };
  strip.addEventListener('pointerup',release);
  strip.addEventListener('pointercancel',release);
  strip.addEventListener('click',e=>{if(dragged&&e.detail!==0){e.preventDefault();e.stopPropagation()}dragged=false},true);
});
