/* Compteur de visites GoatCounter, sans cookie. CODE = nom choisi à la création du compte (CODE.goatcounter.com). Vide = compteur inactif. */
(function(){
  var CODE='';
  if(!CODE)return;
  var attente=[];
  function envoyer(nom){window.goatcounter.count({path:nom,title:nom,event:true});}
  window.vtpStat=function(nom){
    if(window.goatcounter&&window.goatcounter.count)envoyer(nom);else attente.push(nom);
  };
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="tel:"]');
    if(a)window.vtpStat('clic-appeler');
  });
  var s=document.createElement('script');
  s.async=true;s.src='https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter','https://'+CODE+'.goatcounter.com/count');
  s.onload=function(){attente.splice(0).forEach(envoyer);};
  document.head.appendChild(s);
})();
