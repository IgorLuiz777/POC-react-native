import { create } from 'zustand'

type UserState = {
  userData: {
    name: string
    pass: string
  }
  setUserData: (name: string, pass: string) => void
}

const useUser = create<UserState>((set) => ({
  userData: {
    name: '',
    pass: ''
  },
  setUserData: (name, pass) =>
    set({ userData: { name, pass } })
}))

export default useUser
