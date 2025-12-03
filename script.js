const a = document.querySelector('.video-container');
const b = document.querySelector('.switch-btn')
b.addEventListener('click',function()
{
  if(!b.classList.contains('slide'))
  {
    b.classList.add('slide')
    a.pause();
  }
  else{
    b.classList.remove('slide')
    a.play();
  }
})


// now we have to add the preloader for the webpage...
// so firsty we have to select the preloader..
const preloader = document.querySelector('.preloader')
window.addEventListener('load',function()
{
  preloader.classList.add('hide-preloader')
})