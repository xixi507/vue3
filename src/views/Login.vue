<script setup lang="ts" name="Login">
import { ref } from 'vue'
import api from '@/api/api'
import { useRoute, useRouter } from 'vue-router'
import { useAllstore } from '@/stores/index'
const store = useAllstore()
const loginform = ref({
  username: '',
  password: '',
})
const router = useRouter()
const route = useRoute()
const menu = ref([])
const login = async () => {
  const res = await api.getMenu(loginform.value)
  if (res) {
    store.updataMenuList(res.data.menuList)
    store.state.token = res.data.token
    //在这里执行添加路由方法,并传入router
    store.addMenu(router, '')
    console.log('router', router)
    console.log('route', route)
    console.log('res.data.menuList', res.data.menuList)
    router.push('/home')
  }
}
</script>

<template>
  <div class="login-body">
    <el-form :model="loginform" class="login-form">
      <h3>系统登录</h3>
      <el-form-item label="账号">
        <el-input v-model="loginform.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="loginform.password" placeholder="请输入密码" show-password></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="login">登录</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<style scoped>
.login-body {
  width: 100vw;
  height: 100vh;
  /* background: url('../images/background.png'); */
  background-image: linear-gradient(
    to bottom right,
    rgb(153, 211, 72),
    rgb(64, 218, 236),
    rgb(90, 210, 166)
  );
  overflow: hidden;
}
.login-form {
  width: 300px;
  background-color: #fff;
  border: 1px solid #eaeaea;
  border-radius: 15px;
  padding: 35px 35px 15px 35px;
  box-shadow: 0 0 25px #cacaca;
  margin: 300px auto;
  :deep(.el-form-item__content) {
    justify-content: center;
  }
}
.login-form h3 {
  text-align: center;
  margin-bottom: 20px;
  color: #505450;
}
</style>
