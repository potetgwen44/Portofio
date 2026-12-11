/* Construit les pages à partir de data/content.js.
   Normalement, tu n'as PAS besoin de modifier ce fichier. */
(function(){
  var D=window.PORTFOLIO,page=document.body.getAttribute('data-page'),I=D.identite,L=D.liens;
  var root=document.documentElement;
  root.classList.add('js-anim');

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function ext(u){return /^https?:/i.test(u)?' target="_blank" rel="noopener"':''}
  var IC={
    dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    sun:'<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon:'<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };

  /* Logo du menu : image si logoNav est renseigné (initiales si l'image est introuvable), sinon initiales */
  function brandLogo(){
    if(!I.logoNav)return '<i>'+esc(I.initiales)+'</i>';
    return '<img class="brand-logo" src="'+esc(I.logoNav)+'" alt="Logo '+esc(I.prenom+' '+I.nom)+'" data-ini="'+esc(I.initiales)+'" '+
      'onerror="var i=document.createElement(\'i\');i.textContent=this.getAttribute(\'data-ini\');this.replaceWith(i)">';
  }
  function nav(){
    var links=D.pages.map(function(p){
      return '<a href="'+esc(p.href)+'"'+(p.id===page?' aria-current="page"':'')+'>'+esc(p.label)+'</a>';
    }).join('');
    return '<nav class="nav" id="navbar" aria-label="Navigation principale">'+
      '<a class="brand" href="'+esc(D.pages[0].href)+'">'+brandLogo()+esc(I.prenom.charAt(0))+'.'+esc(I.nom)+'</a>'+
      '<div class="links" id="links">'+links+'</div>'+
      '<div class="right">'+
        (L.linkedin?'<a class="pill" href="'+esc(L.linkedin)+'"'+ext(L.linkedin)+'>LinkedIn ↗</a>':'')+
        '<button class="icon-btn" id="theme" type="button" aria-label="Changer de thème clair / sombre" title="Changer de thème">'+IC.sun+IC.moon+'</button>'+
        '<button class="icon-btn" id="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="links">'+IC.menu+'</button>'+
      '</div></nav>';
  }
  function cvBtn(cls){
    return '<a class="btn '+cls+'" href="'+esc(D.cv.fichier)+'" download="'+esc(D.cv.fichier)+'">'+IC.dl+esc(D.cv.libelle)+'</a>';
  }
  function footer(){
    var a=[];
    if(I.email)a.push('<a href="mailto:'+esc(I.email)+'">'+esc(I.email)+'</a>');
    if(I.telephone)a.push('<a href="tel:'+esc(I.telephone.replace(/\s/g,''))+'">'+esc(I.telephone)+'</a>');
    if(L.linkedin)a.push('<a href="'+esc(L.linkedin)+'"'+ext(L.linkedin)+'>LinkedIn</a>');
    if(L.github)a.push('<a href="'+esc(L.github)+'"'+ext(L.github)+'>GitHub</a>');
    if(L.autre&&L.autre.libelle&&L.autre.url)a.push('<a href="'+esc(L.autre.url)+'"'+ext(L.autre.url)+'>'+esc(L.autre.libelle)+'</a>');
    a.push('<a href="'+esc(D.cv.fichier)+'" download="'+esc(D.cv.fichier)+'">CV (PDF)</a>');
    return '<div>© '+new Date().getFullYear()+' '+esc(I.prenom)+' '+esc(I.nom)+'</div><div class="fl">'+a.join('')+'</div>';
  }

  function hero(){
    return '<section class="hero"><div>'+
      '<h1>'+esc(I.prenom)+' <em>'+esc(I.nom)+'</em></h1>'+
      '<p class="role">'+esc(I.titre)+'</p><p class="lead">'+esc(I.accroche)+'</p>'+
      '<div class="btns">'+cvBtn('primary')+
        '<a class="btn" href="#qui-suis-je">Me découvrir</a>'+
        (I.email?'<a class="btn" href="mailto:'+esc(I.email)+'">'+IC.mail+'Me contacter</a>':'')+
      '</div></div><canvas id="sphere" aria-hidden="true"></canvas></section>';
  }
  function about(){
    var p=D.presentation;
    return '<section class="section reveal" id="qui-suis-je"><h2>Qui <em>suis-je</em> ?</h2>'+
      '<p class="sub">Une courte présentation personnelle.</p><div class="about"><div>'+
      (I.photo?'<figure class="photo-box"><img class="photo" src="'+esc(I.photo)+'" alt="Photo de '+esc(I.prenom)+'" onerror="this.parentNode.style.display=\'none\'">'+
        (I.legendePhoto?'<figcaption>'+esc(I.legendePhoto)+'</figcaption>':'')+'</figure>':'')+
      p.paragraphes.map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+'</div>'+
      '<div class="card"><ul class="facts">'+p.faits.map(function(f){
        return '<li><b>'+esc(f.label)+'</b><span>'+esc(f.valeur)+'</span></li>'}).join('')+'</ul></div></div></section>';
  }
  function skills(){
    if(!D.competences.length)return '';
    return '<section class="section reveal" id="competences"><h2>Mes <em>compétences</em></h2><p class="sub">Ce que je sais faire.</p>'+
      '<div class="skills">'+D.competences.map(function(c){
        return '<div class="card hov"><h3>'+esc(c.categorie)+'</h3><div class="chips">'+
          c.items.map(function(i){return '<span class="chip">'+esc(i)+'</span>'}).join('')+'</div></div>'}).join('')+'</div></section>';
  }
  function timeline(id,titre,sub,items,fn){
    if(!items.length)return '';
    return '<section class="section reveal" id="'+id+'"><h2>'+titre+'</h2><p class="sub">'+sub+'</p><ol class="timeline">'+
      items.map(function(x){return '<li'+(x.enCours?' class="now"':'')+'><article class="card">'+fn(x)+'</article></li>'}).join('')+'</ol></section>';
  }
  function formations(){
    return timeline('formation','Mon parcours de <em>formation</em>','D’où je viens et où j’en suis aujourd’hui.',D.formations,function(f){
      return '<span class="tag">'+esc(f.periode)+'</span><h3>'+esc(f.titre)+(f.enCours?'<span class="badge">En cours</span>':'')+'</h3>'+
        '<p><strong>'+esc(f.lieu)+'</strong>'+(f.description?' — '+esc(f.description):'')+'</p>'+
        (f.points&&f.points.length?'<ul>'+f.points.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'');
    });
  }
  function experiences(){
    return timeline('experiences','Expériences <em>professionnelles</em>','Mes expériences en entreprise.',D.experiences,function(e){
      return '<span class="tag">'+esc([e.periode,e.type].filter(Boolean).join(' · '))+'</span><h3>'+esc(e.entreprise)+(e.enCours?'<span class="badge">En cours</span>':'')+'</h3>'+
        '<p><strong>'+esc(e.poste)+'</strong></p>'+
        (e.missions&&e.missions.length?'<ul>'+e.missions.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'');
    });
  }
  function logoHtml(c){
    if(!c.logo)return '';
    return '<div class="logo-tile">'+(/^\s*<svg/i.test(c.logo)?c.logo:
      '<img src="'+esc(c.logo)+'" alt="Logo '+esc(c.organisme)+'" loading="lazy" onerror="this.parentNode.style.display=\'none\'">')+'</div>';
  }
  function badges(c){
    return '<div class="badges">'+(c.annee?'<span class="year-badge">'+esc(c.annee)+'</span>':'')+
      (c.enCours?'<span class="badge">En cours</span>':'')+'</div>';
  }
  function aDetails(c){
    return c.presentation||c.difficultes||c.bilan||(c.contenu&&c.contenu.length)||(c.appris&&c.appris.length)||
      (c.tags&&c.tags.length)||(c.images&&c.images.length);
  }
  function certifs(){
    return '<div class="page-title"><h1>Mes <em>certifications</em></h1><p class="lead">Diplômes et certifications, du plus récent au plus ancien.</p></div>'+
      (D.certifications.length?'':'<p class="sub" style="margin-top:32px">Aucune certification pour le moment.</p>')+'<div class="grid">'+D.certifications.map(function(c,i){
        var det=aDetails(c);
        return '<article class="card reveal'+(det?' clickable':'')+'"'+(det?' tabindex="0" role="button" aria-haspopup="dialog" data-i="'+i+'" aria-label="Voir le détail : '+esc(c.titre)+'"':'')+'>'+
          '<div class="cert-head">'+logoHtml(c)+'<div>'+badges(c)+'<h3>'+esc(c.titre)+'</h3></div></div>'+
          '<p><strong>'+esc(c.organisme)+'</strong>'+(c.description?' — '+esc(c.description):'')+'</p>'+
          (c.lien?'<a class="more" href="'+esc(c.lien)+'"'+ext(c.lien)+'>Voir le certificat ↗</a>':'')+
          (det?'<span class="hint">Voir le détail ↗</span>':'')+'</article>'}).join('')+'</div>';
  }
  /* Fenêtre de détail d'une certification */
  function initModal(){
    var cards=document.querySelectorAll('.card.clickable');
    if(!cards.length)return;
    var m=document.createElement('div');
    m.className='modal';m.hidden=true;
    m.innerHTML='<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">'+
      '<button class="modal-back" type="button">← Toutes les certifications</button>'+
      '<button class="icon-btn modal-close" type="button" aria-label="Fermer la fenêtre">×</button><div id="modal-body"></div></div>';
    document.body.appendChild(m);
    var box=m.firstChild,body=m.querySelector('#modal-body'),closeBtn=m.querySelector('.modal-close'),
        backBtn=m.querySelector('.modal-back'),last=null;
    function liste2(titre,items){
      return items&&items.length?'<h4>'+titre+'</h4><ul>'+items.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'';
    }
    function imgTag(src,alt,cls,autre){
      return '<img'+(cls?' class="'+cls+'"':'')+' src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy"'+(autre?' data-alt="'+esc(autre)+'"':'')+
        ' onerror="if(this.dataset.alt&&this.src.indexOf(this.dataset.alt)<0){this.src=this.dataset.alt}else{this.parentNode.style.display=\'none\'}">';
    }
    function gallery(imgs){
      if(!imgs||!imgs.length)return '';
      return '<div class="gallery">'+imgs.map(function(g){
        var alt=g.legende||'Aperçu',h;
        if(g.srcClair||g.srcSombre){
          /* Deux versions : le thème actif (attribut data-theme de <html>) choisit laquelle est visible, via le CSS */
          var cl=g.srcClair||g.srcSombre,so=g.srcSombre||g.srcClair;
          h=imgTag(cl,alt,'img-theme-clair',so)+imgTag(so,alt,'img-theme-sombre',cl);
        }else if(g.src){h=imgTag(g.src,alt,'','')}
        else return '';
        return '<figure>'+h+(g.legende?'<figcaption>'+esc(g.legende)+'</figcaption>':'')+'</figure>'}).join('')+'</div>';
    }
    function bilan(c){
      if(!c.difficultes&&!c.bilan)return '';
      return '<h4>Difficultés rencontrées et bilan</h4>'+
        (c.difficultes?'<div class="sub-block"><b>Difficultés</b><p>'+esc(c.difficultes)+'</p></div>':'')+
        (c.bilan?'<div class="sub-block"><b>Bilan</b><p>'+esc(c.bilan)+'</p></div>':'');
    }
    function open(i,from){
      var c=D.certifications[i];
      body.innerHTML='<div class="cert-head modal-head">'+logoHtml(c)+'<div><span class="tag">'+
        esc([c.annee,c.periode].filter(Boolean).join(' · '))+'</span><h3 id="modal-title">'+esc(c.titre)+'</h3>'+
        (c.enCours?'<div class="badges"><span class="badge">En cours</span></div>':'')+'</div></div>'+
        (c.description?'<p class="modal-resume">'+esc(c.description)+'</p>':'')+
        (c.tags&&c.tags.length?'<div class="chips">'+c.tags.map(function(t){return '<span class="chip">'+esc(t)+'</span>'}).join('')+'</div>':'')+
        gallery(c.images)+
        (c.presentation?'<h4>Présentation</h4><p class="modal-text">'+esc(c.presentation)+'</p>':'')+
        liste2('Contenu de la certification',c.contenu)+liste2('Ce que j’ai appris',c.appris)+bilan(c)+
        (c.lien?'<div class="btns" style="margin-top:20px"><a class="btn primary" href="'+esc(c.lien)+'"'+ext(c.lien)+'>Voir le certificat ↗</a></div>':'');
      last=from;m.hidden=false;box.scrollTop=0;document.body.style.overflow='hidden';backBtn.focus();
    }
    function close(){
      m.hidden=true;document.body.style.overflow='';
      if(last&&last.focus)last.focus();
    }
    cards.forEach(function(el){
      el.addEventListener('click',function(e){
        if(e.target.closest&&e.target.closest('a'))return;
        open(+el.getAttribute('data-i'),el);
      });
      el.addEventListener('keydown',function(e){
        if(e.key==='Enter'||e.key===' '){e.preventDefault();open(+el.getAttribute('data-i'),el)}
      });
    });
    closeBtn.addEventListener('click',close);
    backBtn.addEventListener('click',close);
    m.addEventListener('click',function(e){if(e.target===m)close()});
    document.addEventListener('keydown',function(e){
      if(m.hidden)return;
      if(e.key==='Escape'){close();return}
      if(e.key==='Tab'){
        var f=box.querySelectorAll('a[href],button');
        if(!f.length)return;
        var first=f[0],end=f[f.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();end.focus()}
        else if(!e.shiftKey&&document.activeElement===end){e.preventDefault();first.focus()}
      }
    });
  }
  function liste(titre,items){
    return items&&items.length?'<h4>'+titre+'</h4><ul>'+items.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'';
  }
  function projets(){
    return '<div class="page-title"><h1>Mes <em>projets</em></h1><p class="lead">Une sélection de réalisations.</p></div>'+
      (D.projets.length?'':'<p class="sub" style="margin-top:32px">Aucun projet pour le moment.</p>')+
      '<div class="grid">'+D.projets.map(function(p){
        var meta=[p.annee,p.outils].filter(Boolean).join(' · ');
        return '<article class="card reveal">'+(p.image?'<img src="'+esc(p.image)+'" alt="Aperçu : '+esc(p.titre)+'" loading="lazy">':'')+
          (meta?'<span class="tag">'+esc(meta)+'</span>':'')+'<h3>'+esc(p.titre)+'</h3><p>'+esc(p.description)+'</p>'+
          liste('Objectifs',p.objectifs)+liste('Éléments techniques',p.elementsTechniques)+
          '<div class="btns" style="margin-top:18px">'+
            (p.pdf?'<a class="btn primary" href="'+esc(p.pdf)+'" download="'+esc(p.pdf.split('/').pop())+'">'+IC.dl+esc(p.pdfLibelle||'En savoir plus')+'</a>':'')+
            (p.lien?'<a class="btn" href="'+esc(p.lien)+'"'+ext(p.lien)+'>Voir le projet ↗</a>':'')+
          '</div></article>'}).join('')+'</div>';
  }

  var views={
    accueil:function(){return hero()+about()+skills()+formations()+experiences()},
    certifications:certifs,
    projets:projets
  };
  document.title=(D.pages.filter(function(p){return p.id===page})[0]||{label:''}).label+' – '+I.prenom+' '+I.nom;
  document.getElementById('nav').outerHTML=nav();
  document.getElementById('app').innerHTML=(views[page]||views.accueil)();
  document.getElementById('footer').innerHTML=footer();
  if(page==='certifications')initModal();

  /* Menu mobile */
  var nb=document.getElementById('navbar'),bg=document.getElementById('burger');
  bg.addEventListener('click',function(){
    var o=nb.classList.toggle('open');bg.setAttribute('aria-expanded',o?'true':'false');
  });

  /* Thème (liens + bouton) */
  Theme.init();

  /* Apparition au défilement */
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }else els.forEach(function(e){e.classList.add('in')});

  /* Sphère de points rouge (page d'accueil) */
  var c=document.getElementById('sphere');if(!c)return;
  var FPS=20, step=1000/FPS, last=0;
  var x=c.getContext('2d'),N=260,P=[],g=Math.PI*(3-Math.sqrt(5)),ang=0;
  for(var i=0;i<N;i++){var y=1-2*i/(N-1),r=Math.sqrt(1-y*y),t=g*i;
    P.push({x:Math.cos(t)*r,y:y,z:Math.sin(t)*r,s:Math.random()})}
  function size(){var d=window.devicePixelRatio||1,w=c.clientWidth;c.width=c.height=w*d;x.setTransform(d,0,0,d,0,0)}
  function draw(){
    var w=c.clientWidth,R=w*.42,cs=Math.cos(ang),sn=Math.sin(ang);
    x.clearRect(0,0,w,w);
    x.fillStyle=getComputedStyle(root).getPropertyValue('--accent').trim();
    P.forEach(function(p){
      var X=p.x*cs-p.z*sn,Z=p.x*sn+p.z*cs,k=(Z+1.4)/2.4;
      x.globalAlpha=.15+.85*k;x.beginPath();
      x.arc(w/2+X*R,w/2+p.y*R,(1+p.s*2.2)*k+.4,0,7);x.fill()});
    ang+=.003*(60/FPS);;
  }
  size();addEventListener('resize',size);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)draw();
  else(function loop(t){
  requestAnimationFrame(loop);      // on programme déjà la suite
  if(t-last<step) return;           // trop tôt : on ne dessine pas
  last=t;
  draw();
})();
})();
