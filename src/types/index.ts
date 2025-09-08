export type Filter = {
  file: boolean
  people: boolean
  chat: boolean
  list: boolean
}

export type Item = {
  id: number
  name: string
  type: 'file' | 'people' | 'chat' | 'list'
  meta: string
}
