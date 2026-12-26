/* Compte les clics sur le numéro de téléphone et les demandes d'estimation (GoatCounter, sans cookie). */
window.suivi=function(nom,titre){
  try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:nom,title:titre,event:true});}catch(e){}
};
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="tel:"]');
  if(a)window.suivi('clic-appeler','Clic sur Appeler');
});
