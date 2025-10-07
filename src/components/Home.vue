<template>
    <div class="h-screen w-[100%] gradient bg-gradient-to-br from-black to-red-500 overflow-scroll">
<h1 class=" text-5xl font-bold text-white text-center pt-10 text-shadow-lg text-shadow-red-500 bg-transparent backdrop-blur-lg inset-0">Portfolio <hr class="my-10 bg-gray-400 "></h1>


       <div class="w-[90%] m-auto flex bg-transparent backdrop-blur-2xl gap-4">
  <!-- Profile image -->
  <div class="w-[300px] flex justify-end">
    <img src="/public/WhatsApp Image 2025-10-06 at 16.16.37_fb05994d.jpg" class="border-2 rounded-xl shadow-2xl shadow-red-500" alt="my pic">
  </div>

  <!-- Swiper -->
  <div class="swiper flex justify-right shadow-2xl shadow-red-500 bg-red-900">
    <div class="swiper-wrapper">
      <div class="swiper-slide" v-for="(img, index) in pics" :key="index">
        <img :src="img" alt="" class="w-[300px] h-[300px] object-cover" />
      </div>
    </div>
    <div class="swiper-button-next"></div>
    <div class="swiper-button-prev"></div>
    <div class="swiper-pagination"></div>
  </div>
</div>

<div class="text-white my-20 mx-10">
 <section class="w-[90%] mx-auto my-10 text-white">
    <!-- About Me -->
    <div class="mb-12">
      <h2 class="text-3xl font-bold mb-4">✨ About Me</h2>
      <p class="text-lg leading-relaxed mb-6">
        Hi, I'm a passionate <strong>Full-Stack Web Developer</strong> with a strong focus on building interactive, responsive, and scalable web applications.
      </p>

      <div class="mb-4">
        <h3 class="text-xl font-semibold">I specialize in:</h3>
        <ul class="list-disc list-inside mt-2 space-y-1 text-base">
          <li><strong>Frontend:</strong> HTML5, CSS3, JavaScript, Vue.js, Tailwind CSS</li>
          <li><strong>Backend:</strong> PHP, MySQL, SQLite, Laravel</li>
          <li><strong>Tools & APIs:</strong> Postman, RESTful APIs, JSON</li>
          <li><strong>Frontend Libraries:</strong> howler.js, vue3-toastification, Swiper.js, FullCalendar</li>
        </ul>
      </div>

      <p class="text-lg leading-relaxed mt-4">
        With a keen interest in <strong>API integration</strong> and <strong>frontend libraries</strong>, I enjoy crafting seamless user experiences by connecting powerful backend logic with dynamic and modern interfaces.
        Whether it's adding intuitive audio feedback with <code>howler.js</code>, sleek carousels using <code>Swiper.js</code>, or real-time event scheduling with <code>FullCalendar</code>, I love enhancing applications with thoughtful interactivity.
      </p>

      <p class="text-lg leading-relaxed mt-4">
        I'm constantly learning, building, and pushing the limits of what the web can do.
      </p>
    </div>

    <!-- What I Do -->
    <div>
      <h2 class="text-3xl font-bold mb-4">💡 What I Do</h2>
      <ul class="list-disc list-inside space-y-2 text-base">
        <li>🔧 Develop full-stack web applications using Laravel & Vue.js</li>
        <li>🧩 Integrate external APIs for dynamic functionality</li>
        <li>🎯 Build responsive, mobile-first UIs with Tailwind CSS</li>
        <li>📊 Create dashboards, scheduling tools, and interactive components</li>
        <li>⚙️ Optimize code for performance, scalability, and user experience</li>
      </ul>
    </div>
  </section>
  <h1 class="text-bold text-3xl w-[90%] m-auto flex "><img src="/public//github-svgrepo-com.svg" class="rounded-full h-10 w-10 bg-white" alt=""> : &nbsp;<a class="underline" target="blank" href="https://github.com/nisar-ahmad-khan"> view repositories</a></h1>
  

  <h1 class="text-bold text-3xl mt-3 w-[90%] m-auto flex "><img src="/public//svgs/loom-svgrepo-com(1).svg" class="rounded-full h-10 w-10 bg-white" alt=""> : &nbsp;<a class="underline" target="blank" href="https://www.loom.com/share/0c74b84bc33c4c81abdfc4a8774e9a4e?sid=fba18bc7-b8e1-4562-bef6-004ed45d2e7d">project-videos</a></h1>

  <p class="w-[90%] m-auto bg-transparent backdrop-blur-md text-bold text-2xl mt-5">
    After completing a hands-on internship in web development in NBTHUB software house, I’m now actively seeking a full-time position where I can apply my skills, contribute to real-world projects, and continue growing as a full-stack developer.
  </p>
</div>
<footer class="bg-black w-full py-6">
    
  <div class="flex justify-center items-center gap-10">
    <!-- WhatsApp Icon -->
    <a href="https://wa.me/03247747752" target="_blank" rel="noopener">
      <img src="/whatsapp-svgrepo-com.svg" alt="WhatsApp" class="h-10 w-10 hover:scale-110 transition duration-300">
    </a>

    <!-- Gmail Icon -->
    <a href="mailto:nisarawan9415@gmail.com">
      <img src="/gmail-old-svgrepo-com.svg" alt="Gmail" class="h-10 w-10 hover:scale-110 transition duration-300">
    </a>
    <p class="text-white">&copy; {{ currentyear }}  Nisar Ahmad. All rights reserved.</p>
  </div>
</footer>

    </div>
    
</template>

<script setup> 
const currentyear = new Date().getFullYear();
const t = ['a','b','c','d','e','f','g','h','i','j','k']
import { onMounted } from 'vue';
import Swiper from 'swiper';
import { Autoplay, Navigation ,Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

onMounted(() => {
  new Swiper('.swiper', {
    modules: [Navigation , Pagination ,Autoplay],
    autoplay:{
        delay:3000,
        disableOnInteraction:false
    },
    direction: 'horizontal',
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    // navigation: {
    //   nextEl: '.swiper-button-next',
    //   prevEl: '.swiper-button-prev',
    // }
  });
});

function date(){
    new Date();

}

const pics = [
    '/public/laravel-svgrepo-com.svg',
    '/public/php-svgrepo-com.svg',
    '/public/tailwind-svgrepo-com.svg',
    '/public/vite.svg',
    '/public/vue-9-logo-svgrepo-com.svg',
    '/public/javascript-svgrepo-com.svg',
    '/public/sqlite-svgrepo-com.svg',
    '/public/mysql-svgrepo-com.svg',
    '/public/postman-icon-svgrepo-com.svg',
    '/public/html-5-svgrepo-com.svg',
    '/public/css-3-svgrepo-com.svg'

]
</script>

<style scoped>
.swiper {
  width: 300px;
  height: 400px;
  border: none;
  border-radius: 10px;
}
</style>
