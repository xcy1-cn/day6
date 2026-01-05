import Home from '@/views/Home'
import Search from '@/views/Search'
import NotFind from '@/views/NotFind.vue'
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter) // VueRouter插件初始化

// 创建了一个路由对象
const router = new VueRouter({
  routes: [{
      path: '/home',
      component: Home
    },
    //$route.params.words 来获取动态的请求参数
    {
      path: '/search/:words?',
      component: Search
    },
    // {
    //   path: '/search',
    //   component: Search
    // },
    // 希望某个路径重定向，强制跳转到某个网页
    {
      path: '/',
      redirect: '/home'
    },
    // 404 需要放在最后，前面都不匹配就跳转此路径
    {path:'*', component: NotFind}
  ]
})

export default router