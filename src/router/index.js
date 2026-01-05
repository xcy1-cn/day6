import Home from '@/views/Home'
import Search from '@/views/Search'
import NotFind from '@/views/NotFind.vue'
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter) // VueRouter插件初始化

// 创建了一个路由对象
const router = new VueRouter({
  // vue路由-模式设置，隐藏默认的/#，只展示写入的路径名， mode： hash（default）/ history（useful）
  // 配置history时要提示一下后台服务器
  mode: 'history',
  routes: [{
      path: '/home',
      component: Home
    },
    //$route.params.words 来获取动态的请求参数
    {
      name: 'search',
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