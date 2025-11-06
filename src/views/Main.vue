<script setup lang="ts" name="Main">
import LeftAside from '@/components/LeftAside.vue'
import Header from '@/components/Header.vue'
import Tags from '@/components/Tags.vue'
import { computed } from 'vue'
import { useAllstore } from '@/stores/index'
import { useRouter } from 'vue-router'

const userstore = useAllstore()
const iscoll = computed(() => {
  return userstore.state.isCollapsed
})
</script>

<template>
  <div class="common-layout">
    <el-container class="main-content">
      <!-- 官方文档没有这么用，因为aside有默认宽度，如果直接改变宽度没有过渡效果，就算加了过渡效果，可不一定和LeftAside里面的el-menu过度时间一样 -->
      <!-- 那如果实在想要el-aside怎么办呢 -->
      <el-aside class="left-aside">
        <LeftAside />
      </el-aside>
      <el-container>
        <el-header class="header">
          <Header />
        </el-header>
        <Tags />
        <el-main style="background-color: #f7f7f7">
          <RouterView />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<style>
.common-layout,
.main-content {
  height: 100vh;
}
.header {
  background-color: rgba(8, 233, 233, 0.827);
}
.left-aside {
  height: 100%;
  background-color: rgba(8, 233, 233, 0.827);
  width: auto; /** 那就给它一个默认宽度，让孩子撑起它的宽度 ，那是不是我就不能随便改宽度了 可以*/
}
</style>
