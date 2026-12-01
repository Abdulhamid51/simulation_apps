import type { Text } from '../../simulator/i18n'

/** Rasm: "art:kalit" (tayyor rasm) yoki data URL (qurilmadan yuklangan) */
export type Img = string

export interface Account {
  id: string
  username: string
  name: Text
  bio: Text
  avatar: Img
  link: string
  followers: number
  following: number
  isPrivate: boolean
}

export interface Me {
  contact: string
  birthday: string
  name: string
  username: string
  bio: string
  link: string
  pronouns: string
  gender: '' | 'female' | 'male' | 'hidden'
  avatar: Img
  isPrivate: boolean
}

export interface Comment {
  id: string
  authorId: string
  text: Text
  at: number
  liked: boolean
  likes: number
}

export interface Photo {
  src: Img
  filter: string
}

export interface Post {
  id: string
  authorId: string
  kind: 'post' | 'reel'
  photos: Photo[]
  caption: Text
  location: Text
  likes: number
  liked: boolean
  saved: boolean
  reposted: boolean
  hideLikes: boolean
  commentsOff: boolean
  comments: Comment[]
  at: number
}

export interface Story {
  id: string
  authorId: string
  photo: Photo
  text: string
  at: number
  seen: boolean
  liked: boolean
}

export interface Message {
  id: string
  fromMe: boolean
  text: Text
  at: number
  liked: boolean
}

export interface Chat {
  userId: string
  messages: Message[]
  unread: boolean
}

export interface Notice {
  id: string
  kind: 'follow' | 'like' | 'comment' | 'welcome'
  userId: string
  postId?: string
  text?: Text
  at: number
  read: boolean
}

export interface SignupDraft {
  step: number
  contact: string
  birthday: string
  name: string
  username: string
}

export interface CreateDraft {
  mode: 'post' | 'story'
  step: number
  photos: Photo[]
  caption: string
  location: string
  storyText: string
}

export interface Data {
  version: 1
  me: Me | null
  loggedIn: boolean
  /** Ro'yxatdan o'tgach profil rasmi qo'shish bosqichi */
  onboarding: boolean
  signup: SignupDraft
  draft: CreateDraft
  posts: Post[]
  stories: Story[]
  following: string[]
  followers: string[]
  blocked: string[]
  reported: string[]
  chats: Chat[]
  notices: Notice[]
  recent: string[]
}
