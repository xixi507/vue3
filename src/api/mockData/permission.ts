import Mock from 'mockjs'
import type { MockConfig } from '@/interface/index.ts'
export default {
  getMenu: (config: MockConfig) => {
    const { username, password } = JSON.parse(config.body)
    // 先判断用户是否存在
    // 判断账号和密码是否对应
    //menuList用于后面做权限分配，也就是用户可以展示的菜单
    if (username === 'admin' && password === 'admin') {
      return {
        code: 200,
        data: {
          menuList: [
            {
              name: 'home',
              path: '/home',
              icon: 'House',
              label: '首页',
              url: 'Home',
            },
            {
              name: 'commodity',
              path: '/commodity',
              label: '商品管理',
              icon: 'Goods',
              url: 'Commodity',
            },
            {
              name: 'user',
              path: '/user',
              icon: 'User',
              url: 'User',
              label: '用户管理',
            },
            {
              name: 'setting',
              path: '/setting',
              label: '设置',
              icon: 'Setting',
              children: [
                {
                  name: 'font-setting',
                  path: 'font-setting',
                  label: '字体设置',
                  icon: 'Setting',
                  url: 'FontSetting',
                },
                {
                  name: 'theme-setting',
                  path: 'theme-setting',
                  label: '主题设置',
                  icon: 'Setting',
                  url: 'ThemeSetting',
                },
                {
                  name: 'color-setting',
                  path: 'color-setting',
                  label: '颜色设置',
                  icon: 'Setting',
                  url: 'ColorSetting',
                },
              ],
            },
            {
              name: 'other',
              path: 'other',
              label: '其他',
              icon: 'Menu',
              children: [
                {
                  name: 'conslut',
                  path: 'conslut',
                  label: '客服咨询',
                  icon: 'Menu',
                  url: 'Conslut',
                },
                {
                  name: 'agreement',
                  path: 'agreement',
                  label: '用户协议',
                  icon: 'Menu',
                  url: 'Agreement',
                },
              ],
            },
          ],
          token: Mock.Random.guid(),
          message: '获取成功',
        },
      }
    } else if (username === 'xiaoxiao' && password === 'xiaoxiao') {
      return {
        code: 200,
        data: {
          menuList: [
            {
              path: '/home',
              name: 'home',
              label: '首页',
              icon: 'house',
              url: 'Home',
            },
            {
              path: '/user',
              name: 'user',
              label: '用户管理',
              icon: 'user',
              url: 'User',
            },
          ],
          token: Mock.Random.guid(),
          message: '获取成功',
        },
      }
    } else {
      return {
        code: -999,
        data: {
          message: '密码错误',
        },
      }
    }
  },
}
