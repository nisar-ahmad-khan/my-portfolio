import { createWebHistory , createRouter } from "vue-router";
import Home from "./components/Home.vue";
import Register from "./components/Register.vue";
import Login from "./components/Login.vue";

const routes = [{
    name:'register',
    path:'/',
    component:Register
},
{
    path:'/login',
    name:'login',
    component:Login
},
{
    name:'home',
    path:'/home',
    component:Home
}]

export const router = createRouter({
    history:createWebHistory(),
    routes
}
)