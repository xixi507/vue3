<script setup lang="ts" name="Tags">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAllstore } from '@/stores'
import type { route } from '@/interface'
const store = useAllstore()
const route = useRoute()
const router = useRouter()
const tags = computed(() => store.state.tags)
const handleMenu = (tag: any) => {
  router.push({ name: tag.name })
  store.selectMenu(tag)
  console.log(tag)
}
const handleClose = (tag: any, index: any) => {
  // 通过pinia管理的
  store.updateTags(tag)
  // 如果点击关闭的tag不是当前页面，直接返回
  if (tag.name !== route.name) return
  if (index === store.state.tags.length) {
    store.selectMenu(tags.value[index - 1])
    router.push({ name: tags.value[index - 1].name })
  } else {
    store.selectMenu(tags.value[index])
    router.push({ name: tags.value[index].name })
  }
}
</script>

<template>
  <div class="tags">
    <el-tag
      :key="tag.name"
      v-for="(tag, index) in tags"
      :closable="tag.name !== 'home'"
      :effect="route.name === tag.name ? 'dark' : 'plain'"
      @click="handleMenu(tag)"
      @close="handleClose(tag, index)"
    >
      {{ tag.label }}
    </el-tag>
  </div>
</template>

<style scoped>
.tags {
  margin: 10px 20px;
}
.el-tag {
  margin-right: 10px;
}
</style>
