'use strict';
(() => {
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 // Retain old shared section URLs from the single-page site.
 if(document.body.classList.contains('page-home')){
  const links={'#pizza':'pizza.html','#pizza-builder':'pizza.html#pizza-builder','#experience':'experiencia.html','#happy-hour':'happy-hour.html','#visit':'visitanos.html'};
  function legacy(){if(links[location.hash])location.replace(links[location.hash]);}
  legacy();window.addEventListener('hashchange',legacy);
 }
})();
