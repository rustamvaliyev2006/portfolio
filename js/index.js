Fancybox.bind("[data-fancybox]", {
  // Your custom options
});

const galleryButtons = document.querySelectorAll('.works__btn')
  
function removeActiveClass() {
   galleryButtons.forEach(btn => {
      btn.classList.remove('active')
   })
}

galleryButtons.forEach(btn => {
   btn.addEventListener('click', () => {
      removeActiveClass()
      btn.classList.add('active')
   })
})


const mixer = mixitup('.works__gallery')
