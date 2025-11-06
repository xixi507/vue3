import request from './request.ts'
import type { UserItem } from '@/interface/index.ts'
export default {
  getTableData() {
    return request({
      url: '/home/getTableData',
      method: 'get',
    })
  },
  getCountData() {
    return request({
      url: '/home/getCountData',
      method: 'get',
    })
  },
  getChartData() {
    return request({
      url: '/home/getChartData',
      method: 'get',
    })
  },
  getUserData(page = 1, limit = 10) {
    return request({
      url: `/user/getUserData?page=${page}&limit=${limit}`,
      method: 'get',
    })
  },
  deleteUser(params: any) {
    return request({
      url: `/user/deleteUser?id=${params.id}`,
      method: 'get',
    })
  },
  addUser(params: UserItem) {
    return request({
      url: `/user/addUser`,
      method: 'post',
      data: params,
    })
  },
  editUser(params: UserItem) {
    return request({
      url: `/user/editUser`,
      method: 'post',
      data: params,
    })
  },
  getMenu(params: any) {
    return request({
      url: '/permission/getMenu',
      method: 'post',
      data: params,
    })
  },
}
