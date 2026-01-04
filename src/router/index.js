import Home from '@/views/Home'
import Search from '@/views/Search'
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter) // VueRouter插件初始化

// 创建了一个路由对象
const router = new VueRouter({
  routes: [
    { path: '/home', component: Home },
    //$route.params.words 来获取动态的请求参数
    { path: '/search/:words?', component: Search },
    // {
    //   path: '/search',
    //   component: Search
    // },
  ]
})

export default router