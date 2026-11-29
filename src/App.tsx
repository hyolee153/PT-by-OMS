import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  FileText,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type MenuItem = { label: string; icon: LucideIcon; group: string }

const menuItems: MenuItem[] = [
  { label: '대시보드', icon: LayoutDashboard, group: '홈' },
  { label: '리더십 과정', icon: GraduationCap, group: '배움과 성장' },
  { label: '교육 일정', icon: CalendarDays, group: '배움과 성장' },
  { label: '과제 · 출석', icon: ClipboardCheck, group: '배움과 성장' },
  { label: '멘토링 둘러보기', icon: HeartHandshake, group: '동행 멘토링' },
  { label: '나의 멘토링', icon: Users, group: '동행 멘토링' },
  { label: '활동 보고서', icon: FileText, group: '동행 멘토링' },
]

const stats = [
  { label: '교육 참여자', value: '128', unit: '명', change: '+12%', icon: Users, tone: 'sage' },
  { label: '운영 중인 과정', value: '06', unit: '개', change: '+2개', icon: BookOpen, tone: 'peach' },
  { label: '진행 중 멘토링', value: '42', unit: '팀', change: '+8%', icon: HeartHandshake, tone: 'lavender' },
  { label: '이번 달 활동', value: '86', unit: '건', change: '+16%', icon: MessageCircle, tone: 'blue' },
]

const schedule = [
  { day: '03', month: '12월', weekday: '화', time: '10:00 — 12:00', title: '리더십의 기초와 자기 이해', type: '리더십 과정', color: 'green' },
  { day: '05', month: '12월', weekday: '목', time: '14:00 — 15:30', title: '멘토링 정기 만남 · 3회차', type: '멘토링', color: 'orange' },
  { day: '07', month: '12월', weekday: '토', time: '09:30 — 12:30', title: '공동체를 세우는 리더십', type: '리더십 과정', color: 'green' },
]

const activities = [
  { initials: '서', name: '서민지 멘토', detail: '활동 보고서를 제출했어요', time: '10분 전', tone: 'avatar-peach' },
  { initials: '도', name: '도윤 멘티', detail: '3회차 과제를 완료했어요', time: '1시간 전', tone: 'avatar-sage' },
  { initials: '하', name: '하늘 멘토', detail: '새로운 멘토링 신청을 확인했어요', time: '3시간 전', tone: 'avatar-lavender' },
]

const pageCopy: Record<string, { eyebrow: string; title: string; description: string }> = {
  '리더십 과정': { eyebrow: 'LEARN & GROW', title: '리더십 과정', description: '함께 배우며 건강한 리더로 성장하는 여정이에요.' },
  '교육 일정': { eyebrow: 'YOUR CALENDAR', title: '교육 일정', description: '다가오는 교육과 멘토링 일정을 한눈에 확인해 보세요.' },
  '과제 · 출석': { eyebrow: 'MY LEARNING', title: '과제 · 출석', description: '배움의 기록을 확인하고 다음 과정을 준비해요.' },
  '멘토링 둘러보기': { eyebrow: 'FIND YOUR GUIDE', title: '멘토링 둘러보기', description: '나의 성장을 함께할 멘토와 멘티를 만나보세요.' },
  '나의 멘토링': { eyebrow: 'GROW TOGETHER', title: '나의 멘토링', description: '서로의 이야기를 나누고 함께 성장하는 시간을 확인해요.' },
  '활동 보고서': { eyebrow: 'REFLECTION & RECORD', title: '활동 보고서', description: '함께한 시간을 돌아보고 성장의 순간을 기록해요.' },
}

function App() {
  const [active, setActive] = useState('대시보드')
  const [isAdmin, setIsAdmin] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const navigate = (label: string) => {
    setActive(label)
    setMobileOpen(false)
  }

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="메뉴 닫기" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><span>O</span><i /></div>
          <div><strong>OMS</strong><small>LEADERSHIP & MENTORING</small></div>
          <button className="close-sidebar" aria-label="메뉴 닫기" onClick={() => setMobileOpen(false)}><X size={19} /></button>
        </div>

        <button className="workspace-switch" onClick={() => showNotice('OMS 공동체 공간입니다.') }>
          <div className="workspace-icon">O</div>
          <span><strong>OMS 공동체</strong><small>리더십 플랫폼</small></span>
          <ChevronDown size={16} className="muted-icon" />
        </button>

        <nav className="main-nav" aria-label="주 메뉴">
          <div className="nav-caption">WORKSPACE</div>
          {menuItems.map((item, index) => {
            const previous = menuItems[index - 1]
            return <div key={item.label}>
              {(!previous || previous.group !== item.group) && item.group !== '홈' && <div className="nav-caption nav-group-caption">{item.group}</div>}
              <button className={`nav-item ${active === item.label ? 'nav-active' : ''}`} onClick={() => navigate(item.label)}>
                <item.icon size={18} strokeWidth={1.8} /><span>{item.label}</span>
                {item.label === '활동 보고서' && <span className="nav-count">3</span>}
              </button>
            </div>
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><div><strong>도움이 필요하신가요?</strong><small>플랫폼 이용 안내를 확인해 보세요.</small></div><ChevronRight size={15} /></div>
          <button className="nav-item settings-button" onClick={() => showNotice('설정 화면은 준비 중이에요.')}><Settings2 size={18} /><span>설정</span></button>
          <div className="profile-row">
            <div className="profile-avatar">민</div>
            <div className="profile-info"><strong>김민서</strong><small>{isAdmin ? '플랫폼 관리자' : '멘토 · 회원'}</small></div>
            <button aria-label="프로필 메뉴" className="icon-button profile-more" onClick={() => showNotice('계정 메뉴를 준비하고 있어요.')}><MoreHorizontal size={19} /></button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="mobile-menu icon-button" aria-label="메뉴 열기" onClick={() => setMobileOpen(true)}><Menu size={21} /></button><div className="breadcrumb">OMS 공동체 <ChevronRight size={14} /> <span>{active}</span></div></div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="검색하기" aria-label="검색" /><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" aria-label="알림" onClick={() => showNotice('새로운 알림이 없어요.')}><Bell size={19} /><i /></button>
            <button className="role-switch" onClick={() => { setIsAdmin(!isAdmin); showNotice(isAdmin ? '사용자 화면으로 전환했어요.' : '관리자 화면으로 전환했어요.') }}><ShieldCheck size={15} /><span>{isAdmin ? '관리자 보기' : '사용자 보기'}</span><ChevronDown size={14} /></button>
          </div>
        </header>

        <div className="page-content">
          {active === '대시보드' ? <Dashboard isAdmin={isAdmin} onNavigate={navigate} onNotice={showNotice} /> : <SectionPage active={active} isAdmin={isAdmin} search={search} onNotice={showNotice} />}
          <footer className="page-footer"><span>© 2025 OMS Leadership & Mentoring Platform</span><span>함께 배우고, 서로의 성장을 돕습니다 <span className="footer-heart">♥</span></span></footer>
        </div>
      </main>
      {notice && <div className="toast"><span className="toast-check"><Check size={14} /></span>{notice}</div>}
    </div>
  )
}

function Dashboard({ isAdmin, onNavigate, onNotice }: { isAdmin: boolean; onNavigate: (label: string) => void; onNotice: (message: string) => void }) {
  return <>
    <section className="welcome-row">
      <div><div className="eyebrow"><Sparkles size={14} /> MONDAY, DECEMBER 02, 2025</div><h1>좋은 아침이에요, 민서님 <span className="wave">✳</span></h1><p>함께 성장하는 오늘, 민서님의 여정을 응원해요.</p></div>
      <button className="primary-button" onClick={() => onNavigate(isAdmin ? '리더십 과정' : '멘토링 둘러보기')}><Plus size={17} />{isAdmin ? '새 과정 만들기' : '멘토링 시작하기'}</button>
    </section>

    {!isAdmin && <div className="member-welcome"><div className="member-welcome-icon"><HeartHandshake size={22} /></div><div><strong>서민지 멘토님과 함께하는 여정</strong><p>다음 만남까지 3일 남았어요. 오늘도 따뜻한 대화를 준비해 볼까요?</p></div><button onClick={() => onNavigate('나의 멘토링')}>멘토링 확인 <ArrowRight size={15} /></button></div>}

    <section className="stats-grid" aria-label="운영 현황">
      {(isAdmin ? stats : [
        { label: '참여 중인 과정', value: '02', unit: '개', change: '진행 중', icon: BookOpen, tone: 'sage' },
        { label: '출석률', value: '94', unit: '%', change: '+4%', icon: ClipboardCheck, tone: 'peach' },
        { label: '멘토링 만남', value: '08', unit: '회', change: '이번 달', icon: HeartHandshake, tone: 'lavender' },
        { label: '제출한 과제', value: '05', unit: '개', change: '모두 완료', icon: FileText, tone: 'blue' },
      ]).map((stat) => <article className="stat-card" key={stat.label}><div className={`stat-icon ${stat.tone}`}><stat.icon size={19} strokeWidth={1.8} /></div><div className="stat-label">{stat.label}</div><div className="stat-bottom"><div className="stat-number">{stat.value}<small>{stat.unit}</small></div><span className="stat-change"><ArrowUpRight size={13} />{stat.change}</span></div></article>)}
    </section>

    <section className="content-grid">
      <article className="panel schedule-panel">
        <div className="panel-heading"><div><div className="panel-kicker">UPCOMING</div><h2>다가오는 일정</h2></div><button className="text-button" onClick={() => onNavigate('교육 일정')}>전체 일정 <ArrowRight size={15} /></button></div>
        <div className="schedule-list">{schedule.map((event) => <div className="schedule-item" key={event.day + event.title}><div className="date-tile"><strong>{event.day}</strong><span>{event.month}</span></div><div className="event-info"><div className="event-title">{event.title}</div><div className="event-meta"><Clock3 size={13} />{event.time}<span className={`event-tag ${event.color}`}>{event.type}</span></div></div><button className="event-arrow icon-button" aria-label={`${event.title} 상세`} onClick={() => onNotice(`${event.title} 상세 정보를 준비하고 있어요.`)}><ChevronRight size={17} /></button></div>)}</div>
        <button className="calendar-link" onClick={() => onNavigate('교육 일정')}><CalendarDays size={15} /> 캘린더에서 일정 보기 <ArrowRight size={14} /></button>
      </article>

      <article className="panel progress-panel">
        <div className="panel-heading"><div><div className="panel-kicker">YOUR JOURNEY</div><h2>{isAdmin ? '이번 기수 진행 현황' : '나의 성장 여정'}</h2></div><button className="icon-button" aria-label="더 보기" onClick={() => onNotice('진행 현황 상세를 준비하고 있어요.')}><MoreHorizontal size={19} /></button></div>
        <div className="course-title-row"><div className="course-art"><BookOpen size={22} /></div><div><strong>PT 리더십 과정 5기</strong><small>2025. 11. 04 — 2026. 02. 28</small></div><span className="status-pill">진행 중</span></div>
        <div className="progress-caption"><span>전체 과정 진행률</span><strong>{isAdmin ? '68%' : '72%'}</strong></div><div className="progress-track"><div style={{ width: isAdmin ? '68%' : '72%' }} /></div>
        <div className="progress-foot"><span>전체 12회차 중 <b>8회차</b> 완료</span><span>다음: 공동체 리더십</span></div>
        <div className="progress-divider" />
        <div className="mentor-mini"><div className="mentor-avatar">서</div><div><strong>{isAdmin ? '활발한 멘토링' : '서민지 멘토'} <span className="online-dot" /></strong><small>{isAdmin ? '이번 주 18건의 만남이 예정되어 있어요' : '다음 만남 · 12월 5일 목요일'}</small></div><button className="icon-button" aria-label="멘토링 보기" onClick={() => onNavigate('나의 멘토링')}><ArrowUpRight size={17} /></button></div>
      </article>
    </section>

    <section className="content-grid lower-grid">
      <article className="panel activity-panel">
        <div className="panel-heading"><div><div className="panel-kicker">COMMUNITY</div><h2>커뮤니티 활동</h2></div><button className="text-button" onClick={() => onNotice('커뮤니티 활동 전체 보기')} >전체 보기 <ArrowRight size={15} /></button></div>
        <div className="activity-list">{activities.map((activity) => <div className="activity-item" key={activity.name}><div className={`activity-avatar ${activity.tone}`}>{activity.initials}</div><div className="activity-copy"><strong>{activity.name}</strong><span>{activity.detail}</span></div><time>{activity.time}</time></div>)}</div>
      </article>
      <article className="quote-card"><div className="quote-mark">“</div><div className="quote-label">오늘의 한 문장</div><blockquote>리더십은 사람들을 위해<br />일하는 것이 아니라,<br /><em>사람들과 함께</em> 일하는 것입니다.</blockquote><div className="quote-credit"><span />함께 성장하는 공동체</div><div className="quote-decoration decor-one" /><div className="quote-decoration decor-two" /></article>
    </section>

    {isAdmin && <section className="admin-strip"><div className="admin-strip-icon"><ClipboardCheck size={19} /></div><div><strong>관리자 확인이 필요한 항목</strong><span>멘토링 신청 4건 · 보고서 검토 3건</span></div><button onClick={() => onNavigate('활동 보고서')}>확인하기 <ArrowRight size={14} /></button><div className="admin-strip-count">7</div></section>}
  </>
}

function SectionPage({ active, isAdmin, search, onNotice }: { active: string; isAdmin: boolean; search: string; onNotice: (message: string) => void }) {
  const copy = pageCopy[active] ?? pageCopy['리더십 과정']
  const [tab, setTab] = useState('전체')
  const [query, setQuery] = useState('')
  const listings = active === '멘토링 둘러보기' ? [
    { name: '서민지', role: '조직문화 · 소통', description: '사람과 사람 사이의 따뜻한 연결을 돕습니다.', tag: '리더십', initials: '서', color: 'avatar-peach' },
    { name: '박도현', role: '팀빌딩 · 코칭', description: '작은 실천으로 건강한 팀을 만들어가요.', tag: '팀 리더십', initials: '박', color: 'avatar-sage' },
    { name: '이하늘', role: '진로 · 성장', description: '나만의 속도로 성장하는 여정을 응원해요.', tag: '성장 코칭', initials: '이', color: 'avatar-lavender' },
  ] : [
    { name: 'PT 리더십 과정 5기', role: '2025. 11. 04 — 2026. 02. 28', description: '나를 이해하고, 함께 성장하는 리더십의 기초를 배웁니다.', tag: '진행 중', initials: '05', color: 'avatar-sage' },
    { name: '공동체 리더십 워크숍', role: '2025. 12. 07 · 오프라인', description: '건강한 공동체를 세우는 실제적인 리더십을 나눠요.', tag: '신청 가능', initials: 'WS', color: 'avatar-peach' },
    { name: '멘토링 오리엔테이션', role: '2025. 12. 12 · 온라인', description: '서로를 알아가며 멘토링의 여정을 시작해요.', tag: '신청 가능', initials: 'PT', color: 'avatar-lavender' },
  ]
  const filtered = listings.filter((item) => `${item.name} ${item.role} ${item.description}`.toLowerCase().includes((query || search).toLowerCase()))
  return <>
    <section className="section-hero"><div className="eyebrow"><Sparkles size={14} /> {copy.eyebrow}</div><div className="section-title-row"><div><h1>{copy.title}</h1><p>{copy.description}</p></div><button className="primary-button" onClick={() => onNotice(active.includes('보고서') ? '새 보고서 작성 화면을 준비하고 있어요.' : '참여 신청 화면을 준비하고 있어요.')}><Plus size={17} />{active.includes('보고서') ? '보고서 작성' : active.includes('멘토링') ? '참여 신청하기' : '새 항목 보기'}</button></div></section>
    <div className="section-stats"><div><span>나의 진행</span><strong>{active.includes('멘토링') ? '2' : '3'}<small> 건</small></strong></div><div><span>이번 달 일정</span><strong>4<small> 건</small></strong></div><div><span>완료 항목</span><strong>8<small> 건</small></strong></div><div className="section-stat-note"><Sparkles size={16} /> 작은 걸음도 성장이에요.</div></div>
    <section className="panel listing-panel"><div className="listing-toolbar"><div className="filter-tabs">{['전체', '진행 중', '신청 가능'].map((item) => <button key={item} className={tab === item ? 'filter-active' : ''} onClick={() => setTab(item)}>{item}</button>)}</div><label className="list-search"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="이름 또는 키워드 검색" /></label></div>
      {filtered.length ? <div className="listing-grid">{filtered.map((item) => <article className="listing-card" key={item.name}><div className="listing-card-top"><div className={`listing-avatar ${item.color}`}>{item.initials}</div><span className="listing-tag">{item.tag}</span></div><h3>{item.name}</h3><div className="listing-role">{item.role}</div><p>{item.description}</p><button className="listing-action" onClick={() => onNotice(`${item.name} 상세 정보를 준비하고 있어요.`)}>자세히 보기 <ArrowRight size={15} /></button></article>)}</div> : <div className="empty-state"><Search size={24} /><strong>검색 결과가 없어요</strong><span>다른 이름이나 키워드로 검색해 보세요.</span></div>}
    </section>
    <section className="soft-note"><div className="soft-note-icon"><ShieldCheck size={18} /></div><div><strong>안전하고 존중받는 공동체를 위해</strong><p>모든 멘토링 연결은 운영팀의 적정성 검토와 승인을 거쳐 진행됩니다. 개인정보는 안전하게 보호돼요.</p></div><ChevronRight size={17} /></section>
    <div className="section-footer-note"><span>{isAdmin ? '관리자 권한으로 운영 데이터를 확인 중입니다.' : '개인정보 보호를 위해 승인된 정보만 표시됩니다.'}</span><span>표시된 데이터는 서비스 미리보기용 가상 데이터입니다.</span></div>
  </>
}

export default App
