export interface CountDataItem {
  name: string
  value: number
  icon: string
  color: string
}
export interface ChartData {
  orderData: any
  videoData: any
  userData: any
}
export interface MockConfig {
  url: string
  body?: any
}
export interface UserItem {
  id: string
  name: string
  addr: string
  age: number
  birth: string
  sex: number
}
export interface route {
  name: string
  path: string
  icon: string
  label: string
  url: string
  component?: any
  children?: route[]
}
