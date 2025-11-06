import axios, { type AxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'

const service = axios.create()
// 添加响应拦截器
service.interceptors.response.use(
  (response) => {
    const { data } = response
    if (data.code === 200) {
      return data
    } else {
      ElMessage.error(data.msg || '网络错误')
      return Promise.reject(new Error(data.msg || '网络错误'))
    }
  },
  (error) => {
    ElMessage.error('网络错误')
    return Promise.reject(error)
  },
)

export default function request(options: AxiosRequestConfig) {
  if (!options.method) {
    options.method = 'get'
  }
  return service(options) //相当于return service.request(options)
}
