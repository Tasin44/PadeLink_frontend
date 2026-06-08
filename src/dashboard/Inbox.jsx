import { useState, useRef, useEffect } from 'react'
import Sidebar from './Sidebar'

const plyImages = ['/frontend_media/ply1.png', '/frontend_media/ply2.png', '/frontend_media/ply3.png', '/frontend_media/ply4.png']

// ─── Conversation data ────────────────────────────────────────────────────────
const initialConversations = [
  {
    id: 1,
    name: 'Jennifer Markus',
    avatar: '/frontend_media/ply1.png',
    preview: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?',
    time: 'Today | 05:30 PM',
    unread: 0,
    online: true,
    messages: [
      { id: 1, from: 'them', text: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?', time: '04:40 PM' },
      { id: 2, from: 'me',   text: 'Oh, hello! All perfectly. I will check it and get back to you soon', time: '04:45 PM' },
      { id: 3, from: 'them', text: 'Oh, hello! All perfectly. I will check it and get back to you soon', time: '04:45 PM' },
      { id: 4, from: 'me',   text: 'Oh, hello! All perfectly. I will check it and get back to you soon', time: '04:45 PM' },
    ],
  },
  {
    id: 2,
    name: 'Iva Ryan',
    avatar: '/frontend_media/ply2.png',
    preview: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?',
    time: 'Today | 05:30 PM',
    unread: 2,
    online: true,
    messages: [
      { id: 1, from: 'them', text: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?', time: '04:45 PM' },
      { id: 2, from: 'me',   text: 'Oh, hello! All perfectly. I will check it and get back to you soon', time: '04:45 PM' },
      { id: 3, from: 'them', text: 'Oh, hello! All perfectly. I will check it and get back to you soon', time: '04:45 PM' },
      { id: 4, from: 'me',   text: 'Oh, hello! All perfectly. I will check it and get back to you soon', time: '04:45 PM' },
      { id: 5, from: 'them', text: 'Can we meet for a match this weekend?', time: '05:30 PM' },
      { id: 6, from: 'them', text: 'I found a great court near Geneva!', time: '05:30 PM' },
    ],
  },
  {
    id: 3,
    name: 'Jerry Helfer',
    avatar: '/frontend_media/ply3.png',
    preview: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?',
    time: 'Today | 05:30 PM',
    unread: 0,
    online: false,
    messages: [
      { id: 1, from: 'me',   text: 'Hi Jerry! Are you free for a match tomorrow?', time: '03:00 PM' },
      { id: 2, from: 'them', text: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?', time: '05:30 PM' },
    ],
  },
  {
    id: 4,
    name: 'David Elson',
    avatar: '/frontend_media/ply4.png',
    preview: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?',
    time: 'Today | 05:30 PM',
    unread: 1,
    online: true,
    messages: [
      { id: 1, from: 'them', text: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?', time: '05:30 PM' },
      { id: 2, from: 'me',   text: 'All perfectly! Will check it now.', time: '05:31 PM' },
    ],
  },
  {
    id: 5,
    name: 'Mary Freund',
    avatar: '/frontend_media/ply1.png',
    preview: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?',
    time: 'Today | 05:30 PM',
    unread: 0,
    online: false,
    messages: [
      { id: 1, from: 'them', text: 'Hey! Did you finish the Hi-Fi wireframes for flora app design?', time: '05:30 PM' },
    ],
  },
  {
    id: 6,
    name: 'Ralph Edwards',
    avatar: '/frontend_media/ply2.png',
    preview: 'Looking forward to our match this weekend!',
    time: 'Yesterday',
    unread: 0,
    online: false,
    messages: [
      { id: 1, from: 'them', text: 'Looking forward to our match this weekend!', time: '06:00 PM' },
      { id: 2, from: 'me',   text: 'Me too! See you at the court 🎾', time: '06:05 PM' },
    ],
  },
]

// ─── Conversation List Item ───────────────────────────────────────────────────
function ConvItem({ conv, selected, onClick }) {
  return (
    <button
      id={`conv-${conv.id}`}
      onClick={onClick}
      className={`w-full flex items-start gap-3 px-4 py-3.5 border-b border-white/5 last:border-0 text-left
        transition-all duration-200
        ${selected ? 'bg-[#1a2f4a]' : 'hover:bg-white/3'}`}
    >
      {/* Avatar + online dot */}
      <div className="relative flex-shrink-0">
        <img
          src={conv.avatar}
          alt={conv.name}
          className="w-11 h-11 rounded-full object-cover"
        />
        {conv.online && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#112240]" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1">
          <span className="text-sm font-semibold text-white truncate">{conv.name}</span>
          {conv.unread > 0 && (
            <span className="flex-shrink-0 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {conv.unread}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 truncate mt-0.5">{conv.preview}</p>
        <div className="flex items-center gap-1 mt-1">
          <svg className="w-3 h-3 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[11px] text-gray-500">{conv.time}</span>
        </div>
      </div>
    </button>
  )
}

// ─── Chat Bubble ─────────────────────────────────────────────────────────────
function ChatBubble({ msg }) {
  const isMe = msg.from === 'me'
  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div className="flex flex-col gap-1 max-w-[75%]">
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed
            ${isMe
              ? 'bg-blue-600 text-white rounded-br-sm'
              : 'bg-[#1a2f4a] text-gray-100 rounded-bl-sm border border-white/5'}`}
        >
          {msg.text}
        </div>
        <span className={`text-[11px] text-gray-500 ${isMe ? 'text-right' : 'text-left'}`}>
          {msg.time}
        </span>
      </div>
    </div>
  )
}

// ─── INBOX PAGE ───────────────────────────────────────────────────────────────
export default function Inbox() {
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [conversations, setConversations] = useState(initialConversations)
  const [activeId, setActiveId]       = useState(2)          // Iva Ryan selected by default
  const [newMsg, setNewMsg]           = useState('')
  const [searchQ, setSearchQ]         = useState('')
  const [showChat, setShowChat]       = useState(false)      // mobile: toggle panel
  const messagesEndRef                = useRef(null)

  const active = conversations.find(c => c.id === activeId)

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeId, active?.messages])

  const selectConv = (id) => {
    setActiveId(id)
    setShowChat(true)
    // Mark as read
    setConversations(prev =>
      prev.map(c => c.id === id ? { ...c, unread: 0 } : c)
    )
  }

  const sendMessage = (e) => {
    e.preventDefault()
    if (!newMsg.trim()) return
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setConversations(prev =>
      prev.map(c =>
        c.id === activeId
          ? {
              ...c,
              preview: newMsg,
              time: `Today | ${now}`,
              messages: [...c.messages, { id: Date.now(), from: 'me', text: newMsg, time: now }],
            }
          : c
      )
    )
    setNewMsg('')
  }

  const filtered = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQ.toLowerCase())
  )

  return (
    <div className="flex min-h-screen bg-[#0d1b2e] font-sans">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Inbox layout */}
      <div className="flex-1 flex min-w-0 overflow-hidden" style={{ height: '100vh' }}>

        {/* ── LEFT: Conversation List ── */}
        <div
          className={`flex flex-col border-r border-white/5 bg-[#0d1b2e]
            w-full md:w-72 lg:w-80 flex-shrink-0
            ${showChat ? 'hidden md:flex' : 'flex'}`}
        >
          {/* Header */}
          <div className="px-4 pt-4 pb-3 border-b border-white/5 flex-shrink-0">
            <div className="flex items-center gap-2 mb-3">
              {/* mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden text-gray-400 hover:text-white mr-1"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-white">All Messages</h1>
            </div>
            {/* Search */}
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="inbox-search"
                type="text"
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                placeholder="Search..."
                className="auth-input pl-10 text-sm"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {filtered.map(conv => (
              <ConvItem
                key={conv.id}
                conv={conv}
                selected={conv.id === activeId}
                onClick={() => selectConv(conv.id)}
              />
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-gray-500 text-sm py-10">No conversations found</p>
            )}
          </div>
        </div>

        {/* ── RIGHT: Chat Panel ── */}
        <div
          className={`flex-1 flex flex-col min-w-0 bg-[#0a1628]
            ${showChat ? 'flex' : 'hidden md:flex'}`}
        >
          {active ? (
            <>
              {/* Chat header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 flex-shrink-0 bg-[#0d1b2e]">
                <div className="flex items-center gap-3">
                  {/* Back on mobile */}
                  <button
                    onClick={() => setShowChat(false)}
                    className="md:hidden text-gray-400 hover:text-white mr-1"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="relative">
                    <img
                      src={active.avatar}
                      alt={active.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    {active.online && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0d1b2e]" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{active.name}</p>
                    <p className="text-xs text-gray-500">{active.online ? 'Online' : 'Offline'}</p>
                  </div>
                </div>
                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button id="chat-search-btn" className="w-9 h-9 rounded-xl bg-[#112240] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/30 transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                  <button className="w-9 h-9 rounded-xl bg-[#112240] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/30 transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4">
                {active.messages.map(msg => (
                  <ChatBubble key={msg.id} msg={msg} />
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input bar */}
              <form
                onSubmit={sendMessage}
                className="flex items-center gap-3 px-4 py-4 border-t border-white/5 bg-[#0d1b2e] flex-shrink-0"
              >
                <input
                  id="chat-message-input"
                  type="text"
                  value={newMsg}
                  onChange={e => setNewMsg(e.target.value)}
                  placeholder="Type your message here..."
                  className="flex-1 bg-[#112240] border border-white/10 text-white placeholder-gray-500
                    rounded-xl px-4 py-3 text-sm outline-none
                    focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 transition-all"
                />
                <button
                  id="send-message-btn"
                  type="submit"
                  disabled={!newMsg.trim()}
                  className="w-11 h-11 bg-blue-600 hover:bg-blue-700 disabled:opacity-40
                    rounded-xl flex items-center justify-center transition-all duration-200
                    shadow-lg shadow-blue-600/25 flex-shrink-0"
                >
                  <svg className="w-5 h-5 text-white rotate-45" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </form>
            </>
          ) : (
            /* Empty state */
            <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
              <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm">Select a conversation to start chatting</p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
