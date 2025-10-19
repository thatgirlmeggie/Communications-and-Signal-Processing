import { defineStore } from 'pinia'
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup, User } from 'firebase/auth'
import { auth, db } from '../services/firebase'
import { doc, getDoc, setDoc } from 'firebase/firestore'

interface UserProfile {
  roles?: string[]
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    roles: [] as string[],
    ready: false,
  }),
  getters: {
    isAuthenticated: (s) => !!s.user,
    isAdmin: (s) => s.roles.includes('admin'),
  },
  actions: {
    initWatcher() {
      if (this.ready) return
      onAuthStateChanged(auth, async (user) => {
        this.user = user
        this.roles = []
        if (user) {
          const ref = doc(db, 'users', user.uid)
          const snap = await getDoc(ref)
          if (snap.exists()) {
            const data = snap.data() as UserProfile
            this.roles = data.roles || []
          } else {
            await setDoc(ref, { roles: ['user'] })
            this.roles = ['user']
          }
        }
        this.ready = true
      })
    },
    async loginEmail(email: string, password: string) {
      await signInWithEmailAndPassword(auth, email, password)
    },
    async registerEmail(email: string, password: string) {
      await createUserWithEmailAndPassword(auth, email, password)
    },
    async loginGoogle() {
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
    },
    async logout() {
      await signOut(auth)
    },
  },
})
