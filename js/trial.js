(function(){
  var h=document.querySelector('.hero');
  if(!h||h.querySelector('.rgs'))return;
  var r=document.createElement('span');r.className='rgs';r.setAttribute('aria-hidden','true');r.innerHTML='<i></i><i></i><i></i>';
  var w=h.querySelector('.hbigw');w.insertAdjacentElement('afterend',r);
})();
