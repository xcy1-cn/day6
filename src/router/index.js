//一级路由
import Layout from "@/views/一级路由页面/Layout.vue";
import Detail from "@/views/一级路由页面/Detail.vue";
import Login from "@/views/一级路由页面/Login.vue";
import Register from "@/views/一级路由页面/Register.vue";


import Vue from "vue";
import VueRouter from "vue-router";

//二级路由
import Article from "@/views/二级路由页面/Article.vue";
import Collect from "@/views/二级路由页面/Collect.vue";
import Like from "@/views/二级路由页面/Like.vue";
import User from "@/views/二级路由页面/User.vue";


Vue.use(VueRouter)

const router = new VueRouter({
    mode: 'history',
    routes:[
        { path: '/', component: Layout},
        {
            path: '/detail',
            component: Detail,
            //子路由配置 /detail/article
            //在detail一级路由里引用<router-view>,配置二级路由出口
            children:[
                {
                    path: '/article',
                    component: Article
                },
                {
                    path: '/collect',
                    component: Collect
                },
                {
                    path: '/like',
                    component: Like
                },
                {
                    path: '/user',
                    component: User
                },
            ]
        },
        {
            path: '/login',
            component: Login
        },
        {
            path: '/register',
            component: Register
        },
    ]
})

export default router