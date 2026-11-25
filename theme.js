/* Thème clair / sombre partagé entre toutes les pages.
   Ordre de priorité : ?theme= dans l'adresse > choix mémorisé > thème du système > sombre.
   Le paramètre dans les liens garantit que ça fonctionne même en ouvrant les fichiers en local. */
(function(){
  var root=document.documentElement;
  function ok(t){return t==='dark'||t==='light'}
  function depuisUrl(){var m=location.search.match(/[?&]theme=(dark|light)/);return m?m[1]:null}
  function memorise(){
    var t=null;try{t=localStorage.getItem('theme')}catch(e){}
    if(ok(t))return t;
    return /^theme:(dark|light)$/.test(window.name)?window.name.slice(6):null;
  }
  function systeme(){try{return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){return 'dark'}}
  function sauver(t){
    try{localStorage.setItem('theme',t)}catch(e){}
    if(window.name===''||/^theme:/.test(window.name))window.name='theme:'+t;
  }
  function liens(t){
    var a=document.querySelectorAll('a[href]');
    for(var i=0;i<a.length;i++){
      var h=a[i].getAttribute('href');
      if(!/\.html(#.*)?$|\.html\?/.test(h)||/^[a-z]+:/i.test(h))continue;
      var ancre='',k=h.indexOf('#');
      if(k>-1){ancre=h.slice(k);h=h.slice(0,k)}
      a[i].setAttribute('href',h.replace(/[?&]theme=(dark|light)/,'')+'?theme='+t+ancre);
    }
  }
  var courant=depuisUrl()||memorise()||systeme();
  root.setAttribute('data-theme',courant);
  window.Theme={init:function(){
    liens(courant);
    var b=document.getElementById('theme');
    if(!b)return;
    b.addEventListener('click',function(){
      courant=courant==='light'?'dark':'light';
      root.setAttribute('data-theme',courant);
      sauver(courant);liens(courant);
    });
  }};
})();
