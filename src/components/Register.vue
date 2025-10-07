<template>
    <div class="bg-red-700 h-screen gradient bg-gradient-to-bl from-black to-red-700 bg-no-repeat bg-center bg-cover" style="background-image: url('/public/bg.jpeg');">
        
        <div class="m-auto h-[80%] w-[70%] fixed inset-0 bg-transparent backdrop-blur-sm text-3xl text-white border-1 shadow-lg shadow-gray-500  rounded-md text-center" >

            <h1 class="my-5 font-bold text-shadow-lg text-shadow-amber-600">Register Your Account</h1>
            
            <div class="m-auto w-[80%] mt-10">



                <input type="text"
  class="w-full py-5 my-5 px-4 border bg-transparent backdrop-blur-2xl hover:scale-110 transition duration-300 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:scale-110 focus:shadow-xl focus:shadow-gray-500"
 placeholder="Enter Your Name.."/>
 <input type="text"
  class="w-full py-5 px-4 border my-5 bg-transparent backdrop-blur-2xl hover:scale-110 transition duration-300  border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:scale-110 focus:shadow-lg focus:shadow-amber-500"
 placeholder="Enter Your Email.."/>
 <input type="text"
  class="w-full py-5 px-4 border my-5 bg-transparent backdrop-blur-2xl hover:scale-110 transition duration-300  border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:scale-110 focus:shadow-xl focus:shadow-amber-500"
 placeholder="Enter Password.."/>

<button type="submit"
  class="w-full font-bold flex justify-center  py-5 px-4 hover:scale-110 transition duration-300  border my-5 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 hover:cursor-pointer focus:scale-110" :class="isLoading ? 'bg-green-500 focus:ring-green-600':'bg-blue-500 focus:ring-blue-600'"
 @click="isLoading = !isLoading"><div v-if="!isLoading">Register</div> <div v-if="isLoading">Please Wait..</div> <div v-if="isLoading" class="ml-3 h-10 w-10 border-4 border-blue-700 border-t-transparent rounded-full animate-spin"></div></button>


<!-- <div class="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div> -->

<!-- <div class="h-20 w-20 border-4 border-t-transparent border-green-600 animation animate-spin rounded-full"></div> -->

            </div>
            <div class="w-[80%] flex justify-end m-auto text-2xl underline">
            <router-link :to="{name:'login'}">already have an account?</router-link>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref } from 'vue';
// import { useRouter , routerLink } from 'vue-router';
const isLoading = ref(false)
</script>

<style scoped>
</style>