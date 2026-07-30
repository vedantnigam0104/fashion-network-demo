'use client';

/**
 * Messenger -- redesigned in an Instagram (gradient "story ring" on
 * active avatars, rounded bubbles, double-tap-to-like reactions) x
 * Snapchat (playful gold accent, animated typing indicator) hybrid
 * style. Framer Motion for message entry, bubble reactions, and the
 * scroll-to-bottom affordance. min-h-0 flex fix retained (that was the
 * real bug behind the "can't find the composer" issue).
 */

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Send, Search, Paperclip, Smile, Archive, ArrowDown, Heart } from 'lucide-react';
import {
  messageService,
  type ConversationSummary,
  type ChatMessage,
} from '@/src/services/messageService';

export default function DemoMessenger() {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showMobileThread, setShowMobileThread] = useState(false);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  const [typing, setTyping] = useState(false);
  const [likedMessages, setLikedMessages] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (behavior: ScrollBehavior = 'auto') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollToBottom(distanceFromBottom > 200);
  };

  useEffect(() => {
    messageService.getConversations().then((data) => {
      setConversations(data);
      setActiveId(data[0]?.id ?? null);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!activeId) return;
    messageService.getMessages(activeId).then(setMessages);
    setShowScrollToBottom(false);
  }, [activeId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const activeConversation = conversations.find((c) => c.id === activeId);

  const filteredConversations = conversations.filter((c) =>
    c.participant.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelectConversation = (id: string) => {
    setActiveId(id);
    setShowMobileThread(true);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const toggleLikeMessage = (id: string) => {
    setLikedMessages((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSend = () => {
    const text = draft.trim();
    if (!text || !activeId) return;
    const newMessage: ChatMessage = { id: `local-${Date.now()}`, sender: 'me', text, time: 'Just now' };
    setMessages((prev) => [...prev, newMessage]);
    setConversations((prev) =>
      prev.map((c) => (c.id === activeId ? { ...c, lastMessage: `You: ${text}`, lastSender: 'me', timestamp: 'Just now' } : c)),
    );
    setDraft('');

    // Snapchat/Instagram-style animated typing indicator before the reply lands.
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply: ChatMessage = { id: `local-reply-${Date.now()}`, sender: 'them', text: 'Sounds great — talk soon!', time: 'Just now' };
      setMessages((prev) => [...prev, reply]);
      setConversations((prev) =>
        prev.map((c) => (c.id === activeId ? { ...c, lastMessage: reply.text, lastSender: 'them', timestamp: 'Just now' } : c)),
      );
    }, 1600);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="h-8 w-40 animate-pulse rounded bg-neutral-200" />
        <div className="mt-6 h-[600px] animate-pulse rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Messages</h1>

      <div
        className="grid grid-cols-1 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm md:grid-cols-3 lg:grid-cols-4"
        style={{ height: 'calc(100vh - 220px)', minHeight: 480 }}>
        {/* Conversation list */}
        <div className={`border-r border-neutral-200 md:col-span-1 ${showMobileThread ? 'hidden md:block' : 'block'}`}>
          <div className="border-b border-neutral-100 p-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-full bg-neutral-100 py-2 pl-9 pr-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-[#D4AF37]/30"
              />
            </div>
          </div>
          <div className="scrollbar-thin overflow-y-auto" style={{ maxHeight: 'calc(100% - 73px)' }}>
            {filteredConversations.map((c, i) => (
              <motion.button
                key={c.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                type="button"
                onClick={() => handleSelectConversation(c.id)}
                className={`flex w-full items-start gap-3 border-b border-neutral-50 p-4 text-left transition-colors hover:bg-neutral-50 ${
                  activeId === c.id ? 'bg-neutral-50' : ''
                }`}>
                <div className="relative shrink-0">
                  {/* Instagram-style gradient "story ring" for online users */}
                  <div
                    className={`h-11 w-11 rounded-full p-[2px] ${
                      c.online ? 'bg-gradient-to-tr from-[#D4AF37] via-[#e8c667] to-[#f5deb3]' : 'bg-transparent'
                    }`}>
                    <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white bg-neutral-100">
                      <Image src={c.participant.avatar} alt={c.participant.name} fill className="object-cover" />
                    </div>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="truncate text-sm font-semibold text-neutral-900">{c.participant.name}</span>
                    <span className="shrink-0 text-xs text-neutral-400">{c.timestamp}</span>
                  </div>
                  <p className={`mt-1 truncate text-xs ${c.unread > 0 ? 'font-medium text-neutral-900' : 'text-neutral-500'}`}>
                    {c.lastMessage}
                  </p>
                </div>
                {c.unread > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] text-[10px] font-semibold text-neutral-900">
                    {c.unread}
                  </motion.span>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Chat panel */}
        <div
          className={`flex min-h-0 flex-col md:col-span-2 lg:col-span-3 ${showMobileThread ? 'flex' : 'hidden sm:flex'}`}
          style={{ height: '100%' }}>
          {activeConversation ? (
            <>
              <div className="flex items-center gap-3 border-b border-neutral-200 p-4">
                <button type="button" onClick={() => setShowMobileThread(false)} className="text-sm text-neutral-400 md:hidden">
                  ←
                </button>
                <Link href={`/creator/${activeConversation.participant.id}`} className="flex flex-1 items-center gap-3">
                  <div
                    className={`h-11 w-11 shrink-0 rounded-full p-[2px] ${
                      activeConversation.online ? 'bg-gradient-to-tr from-[#D4AF37] via-[#e8c667] to-[#f5deb3]' : 'bg-transparent'
                    }`}>
                    <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white bg-neutral-100">
                      <Image src={activeConversation.participant.avatar} alt={activeConversation.participant.name} fill className="object-cover" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900 hover:underline">{activeConversation.participant.name}</p>
                    <p className="text-xs text-neutral-400">
                      {typing ? (
                        <span className="text-[#a8862a]">typing…</span>
                      ) : activeConversation.online ? (
                        'Active now'
                      ) : (
                        'Offline'
                      )}
                    </p>
                  </div>
                </Link>
                <button type="button" className="text-neutral-400 hover:text-neutral-900" aria-label="Archive">
                  <Archive size={18} />
                </button>
              </div>

              <div className="relative min-h-0 flex-1">
                <div ref={scrollRef} onScroll={handleScroll} className="scrollbar-thin absolute inset-0 space-y-3 overflow-y-auto p-4">
                  <AnimatePresence initial={false}>
                    {messages.map((m) => (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className={`group flex gap-2 ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        {m.sender !== 'me' && (
                          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                            <Image src={activeConversation.participant.avatar} alt={activeConversation.participant.name} fill className="object-cover" />
                          </div>
                        )}
                        <div className="relative">
                          <button
                            type="button"
                            onDoubleClick={() => toggleLikeMessage(m.id)}
                            className={`max-w-md rounded-2xl px-4 py-2.5 text-left transition-transform active:scale-[0.98] ${
                              m.sender === 'me' ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-900'
                            }`}>
                            <p className="text-sm">{m.text}</p>
                            <p className={`mt-1 text-xs ${m.sender === 'me' ? 'text-white/50' : 'text-neutral-400'}`}>{m.time}</p>
                          </button>
                          <AnimatePresence>
                            {likedMessages[m.id] && (
                              <motion.span
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className={`absolute -bottom-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-red-500 shadow ${
                                  m.sender === 'me' ? '-left-2' : '-right-2'
                                }`}>
                                <Heart size={12} className="fill-red-500" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {typing && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                      <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                        <Image src={activeConversation.participant.avatar} alt="" fill className="object-cover" />
                      </div>
                      <div className="flex items-center gap-1 rounded-2xl bg-neutral-100 px-4 py-3">
                        {[0, 1, 2].map((d) => (
                          <motion.span
                            key={d}
                            className="h-1.5 w-1.5 rounded-full bg-neutral-400"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                <AnimatePresence>
                  {showScrollToBottom && (
                    <motion.button
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      type="button"
                      onClick={() => scrollToBottom('smooth')}
                      className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-2 text-xs font-medium text-white shadow-lg">
                      <ArrowDown size={14} /> New messages
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              <p className="px-4 text-[10px] text-neutral-300">Double-tap a message to react ❤</p>

              <div className="border-t border-neutral-200 p-4">
                <div className="flex items-center gap-2">
                  <button type="button" className="text-neutral-400 transition-colors hover:text-neutral-900" aria-label="Attach">
                    <Paperclip size={20} />
                  </button>
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 rounded-full bg-neutral-100 px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-[#D4AF37]/30"
                  />
                  <button type="button" className="text-neutral-400 transition-colors hover:text-neutral-900" aria-label="Emoji">
                    <Smile size={20} />
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    whileHover={{ scale: 1.05 }}
                    type="button"
                    onClick={handleSend}
                    disabled={!draft.trim()}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-800 disabled:opacity-40"
                    aria-label="Send">
                    <Send size={18} />
                  </motion.button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-400">
              <div className="text-center">
                <p className="text-lg font-medium">Select a conversation</p>
                <p className="mt-1 text-sm">Choose a thread from the list to view messages</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
