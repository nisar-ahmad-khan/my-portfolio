<template>
    <div class="bg-red-700 h-screen gradient bg-gradient-to-bl from-black to-red-700 bg-no-repeat bg-center bg-cover" style="background-image: url('/public/bg.jpeg');">
        
        <div class="m-auto h-[80%] w-[70%] fixed inset-0 bg-transparent backdrop-blur-sm text-3xl text-white border-1 shadow-lg shadow-gray-500  rounded-md text-center" >

            <h1 class="my-5 font-bold text-shadow-lg text-shadow-amber-600">Login To Your Account</h1>
            
            <div class="m-auto w-[80%] mt-20">



                
 <input type="text"
  class="w-full py-5 px-4 border my-5 bg-transparent backdrop-blur-2xl hover:scale-110 transition duration-300  border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:scale-110 focus:shadow-lg focus:shadow-amber-500"
 placeholder="Enter Your Email Address.."/>
 <input type="text"
  class="w-full py-5 px-4 border my-5 bg-transparent backdrop-blur-2xl hover:scale-110 transition duration-300  border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:scale-110 focus:shadow-xl focus:shadow-amber-500"
 placeholder="Enter Password.."/>

<button type="submit"
  class="w-full font-bold flex justify-center  py-5 px-4 hover:scale-110 transition duration-300  border my-5 border-gray-300 rounded-md focus:outline-none focus:ring-2  hover:cursor-pointer focus:scale-110" :class="isLoading ? 'bg-green-500 focus:ring-green-500' : 'bg-blue-500 focus:ring-blue-500'"
 @click="isLoading = !isLoading"><div v-if="!isLoading">Login</div> <div v-if="isLoading">Please Wait...</div> <div v-if="isLoading" class="ml-3 h-10 w-10 border-5 border-gray-200 border-t-transparent rounded-full animate-spin"></div></button>

            </div>
            <div class="w-[80%] flex justify-end m-auto text-2xl underline">
            <router-link :to="{name:'register'}">create new account</router-link>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref } from 'vue';
const isLoading = ref(false)
</script>

<style scoped>
</style>