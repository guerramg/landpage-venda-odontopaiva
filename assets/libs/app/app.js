  document.getElementById('year').innerText = new Date().getFullYear();

  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  });

  function submitForm(e){
    e.preventDefault();
    alert('Mensagem enviada! O proprietário será notificado.');
    e.target.reset();
  }

  function updateEndereco(place, novoEmbedUrl){
    if(place) document.getElementById('place').innerText = place;
    if(novoEmbedUrl) document.getElementById('gmap').src = novoEmbedUrl;
  }

  updateEndereco('Av. Augusto de Lima, 345 - Centro, Belo Horizonte - MG, CEP 30190-001', 'https://www.google.com/maps/embed?pb=!4v1761830366020!6m8!1m7!1sZOVJWdJX_S7ADnRpRIleKA!2m2!1d-19.92427313844945!2d-43.93916739678411!3f193.35966459359685!4f-1.1407717031002846!5f0.7820865974627469');