<script setup lang="ts" name="User">
import { reactive, onMounted, ref, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { UserItem } from '@/interface/index'
import axios from 'axios'
import api from '@/api/api.ts'
import user from '@/api/mockData/user'
import { log } from 'echarts/types/src/util/log.js'
import { fa } from 'element-plus/es/locales.mjs'
const formInline = reactive({
  userName: '',
})
const userData = ref<any[]>([])
const userDataOrigin = ref<any[]>([])
const config = reactive({
  name: '',
  total: 0,
  page: 1,
  limit: 10,
})
const onAdd = () => {
  console.log('add!')
}
const handleDelete = (val: UserItem) => {
  //如果选择确定，就会执行then中的方法
  ElMessageBox.confirm('你确定删除吗?').then(async () => {
    await api.deleteUser({ id: val.id })
    //删除成功后弹出一个提示框
    ElMessage({
      showClose: true,
      message: '删除成功',
      type: 'success',
    })
    //删除之后重新请求用户数据
    getUserData()
  })
}
const getUserData = async () => {
  const res = await api.getUserData(config.page, config.limit)
  userData.value = res.data.list.map((item: any) => ({
    ...item,
    sex: item.sex === 1 ? '女' : '男',
  }))
  userDataOrigin.value = userData.value
  config.total = res.data.count
}
onMounted(() => {
  getUserData()
})
const handleSearch = () => {
  if (formInline.userName) {
    userData.value = userData.value.filter((item) => item.name.includes(formInline.userName))
  } else {
    userData.value = userDataOrigin.value
  }
}

const onReset = () => {
  userData.value = userDataOrigin.value
}
const tableLable = reactive([
  {
    prop: 'name',
    label: '姓名',
  },
  {
    prop: 'age',
    label: '年龄',
  },
  {
    prop: 'sex',
    label: '性别',
  },
  {
    prop: 'birth',
    label: '出生日期',
    width: 200,
  },
  {
    prop: 'addr',
    label: '地址',
    width: 400,
  },
])
const handleChange = (currentPage: number) => {
  config.page = currentPage
  getUserData()
}
const formUser = reactive<UserItem>({
  id: '',
  name: '',
  addr: '',
  age: 0,
  birth: '',
  sex: 0,
})
const dialogVisible = ref(false)
const action = ref('add')
//表单校验规则
const rules = reactive({
  name: [{ required: true, message: '姓名是必填项', trigger: 'blur' }],
  age: [
    { required: true, message: '年龄是必填项', trigger: 'blur' },
    { type: 'number', message: '年龄必须是数字' },
  ],
  sex: [{ required: true, message: '性别是必选项', trigger: 'change' }],
  birth: [{ required: true, message: '出生日期是必选项' }],
  addr: [{ required: true, message: '地址是必填项' }],
} as any)
const handleClose = () => {
  dialogVisible.value = false
  Object.assign(formUser, {
    id: '',
    name: '',
    addr: '',
    age: 0,
    birth: '',
    sex: 0,
  })
}
const handleAdd = () => {
  action.value = 'add'
  //打开对话窗
  dialogVisible.value = true
}
const timeFormat = (time: Date) => {
  var time = new Date(time)
  var year = time.getFullYear()
  var month = time.getMonth() + 1
  var date = time.getDate()
  function add(m: any) {
    return m < 10 ? '0' + m : m
  }
  return year + '-' + add(month) + '-' + add(date)
}
const userForm = ref()
const onSumit = () => {
  //执行userForm表单的validate进行规则校验，传入一个回调函数，回调函数会接受到一个是否校验通过的变量
  userForm.value.validate(async (valid: any) => {
    //如果校验成功
    if (valid) {
      //res用于接收添加用户或者编辑用户接口的返回值
      let res = null
      //这里无论是新增或者是编辑，我们都要对这个日期进行一个格式化
      //如果不是1997-01-02这种格式，使用timeFormat方法进行格式化
      formUser.birth = /^\d{4}-\d{2}-\d{2}$/.test(formUser.birth)
        ? formUser.birth
        : timeFormat(new Date(formUser.birth))
      //如果当前的操作是新增，则调用新增接口
      if (action.value == 'add') {
        res = await api.addUser(formUser)
      } else if (action.value == 'edit') {
        res = await api.editUser(formUser)
      }
      //如果接口调用成功
      if (res) {
        //关闭对话框，重置表单，重新请求用户数据
        dialogVisible.value = false
        userForm.value.resetFields()
        getUserData()
      }

      //如果校验失败
    } else {
      ElMessage({
        showClose: true,
        message: '请输入正确的内容',
        type: 'error',
      })
    }
  })
}
const handleEdit = (val: UserItem) => {
  action.value = 'edit'
  dialogVisible.value = true
  nextTick(() => {
    Object.assign(formUser, { ...val, sex: '' + val.sex })
  })
}
</script>

<template>
  <div class="user-header">
    <el-button type="primary" @click="handleAdd">新增</el-button>
    <el-form :inline="true" :model="formInline" class="demo-form-inline">
      <el-form-item>
        <el-input v-model="formInline.userName" placeholder="请输入用户名" clearable />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button type="primary" @click="onReset">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
  <div class="user-table">
    <el-table :data="userData" style="width: 100%">
      <el-table-column
        v-for="item in tableLable"
        :prop="item.prop"
        :label="item.label"
        :width="item.width ? item.width : 125"
      />
      <el-table-column fixed="right" label="操作" min-width="120">
        <template #default="{ row }">
          <el-button type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" size="small" @click="handleDelete(row)"> 删除 </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      class="pager"
      background
      layout="prev, pager, next"
      :total="config.total"
      :current-page="config.page"
      :page-size="config.limit"
      @current-change="handleChange"
      size="small"
    />

    <el-dialog
      v-model="dialogVisible"
      :title="action == 'add' ? '新增用户' : '编辑用户'"
      width="35%"
      :before-close="handleClose"
    >
      <!--需要注意的是设置了:inline="true"，
		会对el-select的样式造成影响，我们通过给他设置一个class=select-clearn
		在css进行处理-->
      <el-form :inline="true" :model="formUser" :rules="rules" ref="userForm">
        <el-row>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="formUser.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年龄" prop="age">
              <el-input v-model.number="formUser.age" placeholder="请输入年龄" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item class="select-clearn" label="性别" prop="sex">
              <el-select v-model="formUser.sex" placeholder="请选择">
                <el-option label="男" :value="1" />
                <el-option label="女" :value="0" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期" prop="birth">
              <el-date-picker
                v-model="formUser.birth"
                type="date"
                placeholder="请输入"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item label="地址" prop="addr">
            <el-input v-model="formUser.addr" placeholder="请输入地址" />
          </el-form-item>
        </el-row>
        <el-row style="justify-content: flex-end">
          <el-form-item>
            <el-button type="primary" @click="handleClose">取消</el-button>
            <el-button type="primary" @click="onSumit">确定</el-button>
          </el-form-item>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>

<style scoped lang="less">
.demo-form-inline .el-input {
  --el-input-width: 220px;
}

.demo-form-inline .el-select {
  --el-select-width: 220px;
}
.user-header {
  display: flex;
  justify-content: space-between;
}
.user-table {
  position: relative;
  height: 520px;
  .pager {
    position: absolute;
    right: 10px;
    bottom: 30px;
  }
  .el-table {
    width: 100%;
    height: 500px;
  }
}
.select-clearn {
  display: flex;
}
</style>
