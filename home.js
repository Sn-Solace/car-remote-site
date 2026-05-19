import { Channel3 } from "@channel3/sdk/client.js";

const client = new Channel3();

const clientWithKey = new Channel3({
    apiKey: "" 
});

lucide.createIcons();


    function generateShowroom(){

      const input = document.getElementById('searchInput').value;
      const preview = document.getElementById('apiPreview');
      const title = document.getElementById('previewTitle');

      if(input.trim() === ''){
        alert('Please enter a vehicle brand');
        return;
      }

      preview.style.display = 'block';

      title.innerHTML = `${input} Dynamic Showroom`;

    }

    const serviceCards = document.querySelectorAll('.service-card');

    const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){
        entry.target.classList.add('active');
        }

    });

    },{ threshold:0.3 });

    serviceCards.forEach(card=>{
    observer.observe(card);
    });

    const trackingVideos = document.querySelectorAll('.tracking-video');
    const trackingSection = document.querySelector('.tracking');

    let currentVideo = 0;

    function playVideo(index){

    trackingVideos.forEach((video,i)=>{

        video.pause();
        video.currentTime = 0;
        video.classList.remove('active-video');

        if(i === index){
        video.classList.add('active-video');
        }

    });

    trackingVideos[index].play();

    }

    trackingVideos.forEach((video,index)=>{

    video.addEventListener('ended',()=>{

        currentVideo++;

        if(currentVideo >= trackingVideos.length){
        currentVideo = 0;
        }

        playVideo(currentVideo);

    });

    });

    const trackingObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){
        playVideo(currentVideo);
        }
        else{
        trackingVideos.forEach(video=>video.pause());
        }

    });

    },{ threshold:0.45 });

    trackingObserver.observe(trackingSection);