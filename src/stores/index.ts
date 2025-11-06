import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { route } from '@/interface'
import { useRouter, type Router } from 'vue-router'
function initState() {
  return {
    isCollapsed: false,
    tags: [
      {
        path: '/home',
        name: 'home',
        label: '首页',
        icon: 'home',
      },
    ],
    currenMenu: null as route | null, // 改为可以存储单个路由对象
    token: '',
    menuList: [] as route[],
    routeList: [] as any[],
  }
}
export const useAllstore = defineStore('userData', () => {
  const state = ref(initState())
  // 监听state变化，将其持久化到localStorage
  watch(
    state,
    (newobj) => {
      if (newobj.token) {
        const stateSave = {
          ...newobj,
          routeList: [],
        }
        localStorage.setItem('store', JSON.stringify(stateSave))
      }
    },
    { deep: true },
  )

  // 管理标签页tag
  function selectMenu(val: route) {
    if (val.name == 'home') {
      state.value.currenMenu = null
    } else {
      state.value.currenMenu = val
      let index = state.value.tags.findIndex((item) => item.name === val.name)
      index === -1 ? state.value.tags.push(val) : ''
    }
  }
  // 更新菜单列表
  function updataMenuList(val: any) {
    state.value.menuList = val
    console.log(' state.value.menuList ', state.value.menuList)
  }
  // 更新标签页
  function updateTags(tag: any) {
    let index = state.value.tags.findIndex((item) => item.name === tag.name)
    state.value.tags.splice(index, 1)
  }
  // 添加菜单路由
  function addMenu(router: Router, type: string) {
    if (type == 'refresh') {
      const storeData = localStorage.getItem('store')
      if (storeData) {
        const parsedData = JSON.parse(storeData)
        if (parsedData) {
          state.value = parsedData
          state.value.routeList = []
        }
      } else {
        return
      }
    }
    const menu = state.value.menuList //获取菜单数据列表
    //这里**代表0或多个文件夹，*代表文件。就是把views下的文件全部导入
    const module = import.meta.glob('../views/**/*.vue')
    //这个是菜单格式化后的路由数组
    const routeArr = <route[]>[]
    //格式化菜单路由
    menu.forEach((item) => {
      //如果菜单有children
      if (item.children) {
        //把children遍历格式化
        item.children.forEach((val) => {
          let url = `../views/${val.url}.vue`
          //这里通过url取出对应的组件
          val.component = module[url]
        })
        //需要注意的是我们只需要为item.children中的菜单添加路由，所以我们把它解构出来
        routeArr.push(...item.children)
      } else {
        let url = `../views/${item.url}.vue`
        item.component = module[url]
        routeArr.push(item)
      }
    })

    state.value.routeList = [] //清空删除函数数组
    console.log('routeArr.getRoutes()', routeArr)
    let routers = router.getRoutes() //获取当前路由
    routers.forEach((item) => {
      if (!item.name || item.name === 'main' || item.name === 'login' || item.name === '404') {
        return
      } else {
        router.removeRoute(item.name) //删除其他路由
      }
    })
    //遍历routeArr
    routeArr.forEach((item) => {
      state.value.routeList.push(router.addRoute('main', item as any))
    })
  }
  function clean() {
    state.value.routeList.forEach((item) => {
      if (item) item()
    })
    state.value = initState()
    localStorage.removeItem('store')
    console.log('state.value', state.value)
  }
  return { state, selectMenu, updateTags, updataMenuList, addMenu, clean }
})
