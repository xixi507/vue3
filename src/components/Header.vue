<script setup lang="ts" name="Header">
import { ArrowRight, Menu } from '@element-plus/icons-vue'
import { useAllstore } from '@/stores/index'
import { useRouter } from 'vue-router'
import { use } from 'echarts/types/src/extension.js'
import { computed } from 'vue'
const userstore = useAllstore()
const getImage = (user: string) => {
  return new URL(`../images/${user}.png`, import.meta.url).href
}
const chagecollopse = () => {
  return (userstore.state.isCollapsed = !userstore.state.isCollapsed)
}
const router = useRouter()
const handleLogout = () => {
  router.push('/login')
  userstore.clean()
}
const current = computed(() => userstore.state.currenMenu)
</script>

<template>
  <div class="top">
    <div class="left-top">
      <el-button size="small" @click="chagecollopse">
        <el-icon><Menu /></el-icon
      ></el-button>
      <span>
        <el-breadcrumb :separator-icon="ArrowRight" class="bread">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item v-if="current" :to="current.path">{{
            current.label
          }}</el-breadcrumb-item>
        </el-breadcrumb>
      </span>
    </div>
    <div class="right-top">
      <el-dropdown>
        <span class="el-dropdown-link">
          <img :src="getImage('user')" alt="" />
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleLogout">退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<style scoped lang="less">
.left-top > span {
  margin-left: 15px;
}
.top {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  justify-content: space-between;
}
.left-top {
  display: flex;
  align-items: center;
  el-button {
    margin-right: 20px;
  }
}
.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.bread {
  cursor: pointer;
  color: #000;
}
</style>
