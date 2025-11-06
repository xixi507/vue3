<script setup lang="ts" name="LeftAside">
import { computed } from 'vue'
import { useAllstore } from '@/stores/index'
import { useRouter, useRoute } from 'vue-router'
import { Setting, House, Goods, User, Menu } from '@element-plus/icons-vue'
import type { route } from '@/interface/index'
const store = useAllstore()
const items = computed(() => store.state.menuList)
console.log('items', items.value)

const hasChildren = computed(() => items.value.filter((item) => item?.children))
const noChildren = computed(() => items.value.filter((item) => !item.children))

const iscoll = computed(() => {
  return store.state.isCollapsed
})

const router = useRouter()
const route = useRoute()

const activeMenu = computed(() => {
  return route.path
  console.log('uuuhsuhuh')
})
const handleMenu = (item: route) => {
  router.push({ name: item.name })
  store.selectMenu(item)
  console.log('item.name', item.name)
}
</script>

<template>
  <!-- 在这里改 -->
  <el-menu class="leftmain-menu" :collapse="iscoll" :default-active="activeMenu" router>
    <h3>后台管理系统</h3>
    <el-menu-item
      class="custom-menu-item"
      v-for="item in noChildren"
      :key="item.path"
      :index="item.path"
      @click="handleMenu(item)"
    >
      <el-icon><component :is="item.icon" /></el-icon>
      <span>{{ item.label }}</span>
    </el-menu-item>

    <el-sub-menu class="sub-menu" v-for="item in hasChildren" :key="item.path" :index="item.path">
      <template #title>
        <el-icon><component :is="item.icon" /></el-icon>
        <span>{{ item.label }}</span>
      </template>
      <el-menu-item-group
        v-for="nextItem in item.children"
        :key="nextItem.path"
        class="next custom-menu-bg"
        @click="handleMenu(nextItem)"
      >
        <el-menu-item class="custom-menu-item" :index="nextItem.path">{{
          nextItem.label
        }}</el-menu-item>
      </el-menu-item-group>
    </el-sub-menu>
  </el-menu>
</template>

<style scoped>
.leftmain-menu > h3 {
  color: #000;
  margin: 0px;
  padding-top: 10px;
  padding-bottom: 10px;
  text-align: center;
}
.custom-menu-item,
h3,
.custom-menu-bg {
  background-color: rgba(8, 233, 233, 0.827) !important;
  color: #322626 !important;
}

.leftmain-menu:not(.el-menu--collapse) {
  width: 180px;
}

.custom-menu-item:hover {
  color: rgb(98, 17, 221) !important;
  background-color: aqua !important;
}
</style>

<style>
.sub-menu > .el-sub-menu__title {
  background-color: rgba(8, 233, 233, 0.827) !important;
  color: #322626 !important;
}
.sub-menu > .el-menu-item:hover {
  color: rgb(98, 17, 221) !important;
  background-color: aqua !important;
}
.el-menu-item.is-active {
  background-color: aqua !important;
  color: rgb(98, 17, 221) !important;
}
</style>
