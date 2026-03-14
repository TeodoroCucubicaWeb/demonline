const seletor = document.getElementById("seletorTemporada"); const videos = document.querySelectorAll(".video"); seletor.addEventListener("change", function () { const temporadaEscolhida = this.value; 
    // Esconde todos os vídeos//  
    videos.forEach(video => { video.style.display = "none"; }); 
    // Mostra apenas os da temporada escolhida //
     if (temporadaEscolhida) { const videosSelecionados = document.querySelectorAll("." + temporadaEscolhida); videosSelecionados.forEach(video => { video.style.display = "inline-block"; }); } });

        function mudouTamanho () {
               if (window.innerWidth <= 768){
                   itens.style.display = 'none'
               } else {
               itens.style.display = 'block'
       }
   }


function clickMenu(){
            if (itens.style.display == 'block'){
                itens.style.display = 'none'
            } else{
                itens.style.display = 'block'
            }
        }


        function musica(){
        const musicIcon = document.getElementById('music-icon');
        const audio = document.getElementById('audio');
            
        if (audio.paused) {
                audio.play();
                musicIcon.innerHTML = '🔊'; // Mudando o ícone para "tocar"
            } else {
                audio.pause();
                musicIcon.innerHTML = '🎶'; // Mudando o ícone para "parar"
            }

        }