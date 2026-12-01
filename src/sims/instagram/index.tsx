import { useEffect, useState } from 'react'
import { l } from '../../simulator/i18n'
import { useReportMissions } from '../../simulator/guide'
import type { Simulation } from '../../simulator/SimShell'
import { STRANGER } from './data/seed'
import { guide } from './guide'
import { NavProvider, useNav, type Route, type Tab } from './nav'
import { ME, StoreProvider, clearInstagram, useStore } from './store'
import { Home as HomeIcon, Plane, Reels as ReelsIcon, Search as SearchIcon } from './components/icons'
import { Avatar, OverlayProvider } from './components/ui'
import { Onboarding, Welcome } from './screens/Auth'
import { Create } from './screens/Create'
import { Home } from './screens/Home'
import { ChatScreen, Messages } from './screens/Messages'
import { Notifications } from './screens/Notifications'
import { EditProfile, Follows, Profile } from './screens/Profile'
import { Reels } from './screens/Reels'
import { Search } from './screens/Search'
import { Blocked, CollectionGrid, PostList, Settings } from './screens/Settings'
import { Stories } from './screens/Stories'
import './instagram.css'

function Screen({ route }: { route: Route }) {
  switch (route.name) {
    case 'profile': return <Profile userId={route.userId} />
    case 'posts': return <PostList {...route} />
    case 'grid': return <CollectionGrid list={route.list} />
    case 'follows': return <Follows userId={route.userId} tab={route.tab} />
    case 'chat': return <ChatScreen userId={route.userId} />
    case 'stories': return <Stories userId={route.userId} />
    case 'create': return <Create />
    case 'editProfile': return <EditProfile />
    case 'settings': return <Settings />
    case 'blocked': return <Blocked />
    case 'notifications': return <Notifications />
  }
}

const TABS: Tab[] = ['home', 'reels', 'messages', 'search', 'profile']

function TabBar() {
  const { data, user } = useStore()
  const { tab, go } = useNav()
  const unread = data.chats.filter((c) => c.unread && !data.blocked.includes(c.userId)).length
  const icons = { home: HomeIcon, reels: ReelsIcon, messages: Plane, search: SearchIcon }
  return (
    <nav className={`tabbar ${tab === 'reels' ? 'dark' : ''}`}>
      {TABS.map((id) => {
        const Icon = id === 'profile' ? null : icons[id]
        return (
          <button key={id} className={`badge-host ${tab === id ? 'on' : ''}`} onClick={() => go(id)} aria-label={id} aria-current={tab === id} data-guide={`tab-${id}`}>
            {Icon ? <Icon fill={tab === id} /> : <Avatar src={user(ME).avatar} size={28} />}
            {id === 'messages' && unread > 0 && <i className="badge">{unread}</i>}
          </button>
        )
      })}
    </nav>
  )
}

function Main() {
  const { tab, stack } = useNav()
  const top = stack.at(-1)?.route.name
  const roots = { home: <Home />, reels: <Reels />, messages: <Messages />, search: <Search />, profile: <Profile userId={ME} root /> }
  return (
    <>
      <div className="ig-body">
        <div className="layer" key={tab} inert={stack.length > 0}>
          {roots[tab]}
        </div>
        {stack.map(({ key, route }, i) => (
          <div className="layer" key={key} inert={i < stack.length - 1}>
            <Screen route={route} />
          </div>
        ))}
      </div>
      {top !== 'chat' && top !== 'stories' && top !== 'create' && <TabBar />}
    </>
  )
}

function useMissions() {
  const { data } = useStore()
  const me = data.me
  const mine = data.posts.filter((p) => p.authorId === ME)
  useReportMissions([
    { id: 'account', title: l('Akkaunt yarating', 'Создайте аккаунт', 'Create an account'), done: !!me },
    { id: 'photo', title: l("Profil rasmi qo'ying", 'Добавьте фото профиля', 'Add a profile picture'), done: !!me?.avatar },
    { id: 'bio', title: l("Bio to'ldiring", 'Заполните раздел «О себе»', 'Write your bio'), done: !!me?.bio.trim() },
    { id: 'follow', title: l("3 ta akkauntga obuna bo'ling", 'Подпишитесь на 3 аккаунта', 'Follow 3 accounts'), done: data.following.length >= 3 },
    { id: 'like', title: l('Postga layk bosing', 'Поставьте «Нравится»', 'Like a post'), done: data.posts.some((p) => p.liked) },
    { id: 'comment', title: l('Yaxshi izoh yozing', 'Напишите добрый комментарий', 'Write a kind comment'), done: data.posts.some((p) => p.comments.some((c) => c.authorId === ME)) },
    { id: 'post', title: l('Post joylang', 'Опубликуйте пост', 'Share a post'), done: mine.length > 0 },
    { id: 'story', title: l('Hikoya joylang', 'Опубликуйте историю', 'Share a story'), done: data.stories.some((s) => s.authorId === ME) },
    { id: 'message', title: l("Do'stingizga xabar yozing", 'Напишите другу', 'Message a friend'), done: data.chats.some((c) => c.userId !== STRANGER && c.messages.some((m) => m.fromMe)) },
    { id: 'private', title: l('Akkauntni yopiq qiling', 'Сделайте аккаунт закрытым', 'Make your account private'), done: !!me?.isPrivate },
    { id: 'block', title: l('Shubhali akkauntni bloklang', 'Заблокируйте подозрительный аккаунт', 'Block the suspicious account'), done: data.blocked.includes(STRANGER) },
  ])
}

function Root() {
  const { data } = useStore()
  useMissions()
  if (!data.me || !data.loggedIn) return <div className="ig-body"><Welcome /></div>
  if (data.onboarding) return <div className="ig-body"><Onboarding /></div>
  return (
    <NavProvider>
      <Main />
    </NavProvider>
  )
}

function StatusBar() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="statusbar" aria-hidden="true">
      <span>{`${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`}</span>
      <i className="island" />
      <span className="battery"><i /></span>
    </div>
  )
}

const Splash = () => (
  <div className="splash">
    <span className="logo" />
  </div>
)

function App() {
  return (
    <OverlayProvider>
      <StatusBar />
      <StoreProvider fallback={<Splash />}>
        <Root />
      </StoreProvider>
    </OverlayProvider>
  )
}

export const instagram: Simulation = {
  id: 'instagram',
  title: l('Instagram', 'Instagram', 'Instagram'),
  App,
  guide,
  reset: clearInstagram,
}
