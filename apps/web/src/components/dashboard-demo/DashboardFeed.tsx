'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  MessageCircle,
  Share2,
  Send,
  X,
  UserPlus,
  Check,
  Sparkles,
  TrendingUp,
  Calendar,
  ImagePlus,
  Bookmark,
} from 'lucide-react';
import {
  feedService,
  type FeedPost,
  type FeedSidebarData,
} from '@/src/services/feedService';

/**
 * Redesigned to match Project A's (ThreadWire) CommunityPostCard exactly:
 * `rounded-2xl border border-neutral-200 bg-white p-5` unified card
 * (no separate header/image band), inline 4:3 image, neutral hashtag
 * pills, `border-t border-neutral-100 pt-3` action row, gold-filled
 * bookmark instead of a generic like count on comment. Sidebar cards use
 * the same border/radius language. Welcome header switched from a dark
 * gradient banner to ThreadWire's actual pattern: large avatar + plain
 * "Welcome back" heading on a light background.
 *
 * All functionality is unchanged from before: like, comment, connect,
 * post composer, lightbox, tag filtering, sidebar suggestions/trending/
 * events — this is a visual-only redesign per the Project A -> Project B
 * skin-swap brief.
 */
export default function DashboardFeed() {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [sidebar, setSidebar] = useState<FeedSidebarData | null>(null);
  const [loading, setLoading] = useState(true);

  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [savedPosts, setSavedPosts] = useState<Record<string, boolean>>({});
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [lightboxPost, setLightboxPost] = useState<FeedPost | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>(
    {},
  );
  const [composerText, setComposerText] = useState('');

  useEffect(() => {
    Promise.all([feedService.getPosts(), feedService.getSidebar()]).then(
      ([p, s]) => {
        setPosts(p);
        setSidebar(s);
        setLoading(false);
      },
    );
  }, []);

  const toggleLike = (postId: string) => {
    setLikedPosts((prev) => ({ ...prev, [postId]: !prev[postId] }));
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, likes: p.likes + (likedPosts[postId] ? -1 : 1) }
          : p,
      ),
    );
  };

  const toggleSave = (postId: string) => {
    setSavedPosts((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleConnect = (id: string) => {
    setConnected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addComment = (postId: string) => {
    const text = (commentDrafts[postId] || '').trim();
    if (!text) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `local-${Date.now()}`,
                  author: 'You',
                  avatar: '/images/about-us/about-us-2.jpg',
                  text,
                },
              ],
            }
          : p,
      ),
    );
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  const handlePublish = () => {
    if (!composerText.trim()) return;
    const newPost: FeedPost = {
      id: `local-${Date.now()}`,
      author: {
        id: 'demo-user',
        name: 'You',
        title: 'Creative Professional',
        avatar: '/images/about-us/about-us-2.jpg',
      },
      image: '/images/about-us/about-banner.jpg',
      caption: composerText.trim(),
      tags: [],
      likes: 0,
      comments: [],
      timestamp: 'Just now',
    };
    setPosts((prev) => [newPost, ...prev]);
    setComposerText('');
  };

  const visiblePosts = activeTag
    ? posts.filter((p) => p.tags.includes(activeTag))
    : posts;

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-96 animate-pulse rounded-2xl bg-neutral-100"
              />
            ))}
          </div>
          <div className="h-64 animate-pulse rounded-2xl bg-neutral-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Welcome header -- matches Project A's DashboardPage header exactly */}
      <div className="mb-8 flex items-center gap-4">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-neutral-100">
          <Image
            src="/images/about-us/about-us-2.jpg"
            alt="Your profile"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
            Welcome back
          </h1>
          <p className="text-sm text-neutral-500">
            Here&apos;s what&apos;s happening in your fashion network
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main feed */}
        <div className="space-y-6">
          {/* Composer */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <div className="flex gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                <Image
                  src="/images/about-us/about-us-2.jpg"
                  alt="You"
                  fill
                  className="object-cover"
                />
              </div>
              <input
                value={composerText}
                onChange={(e) => setComposerText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handlePublish()}
                placeholder="Share a project update, casting call, or milestone..."
                className="flex-1 rounded-full bg-neutral-100 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3">
              <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                <ImagePlus className="h-4 w-4" /> Photo / Video
              </span>
              <button
                type="button"
                onClick={handlePublish}
                disabled={!composerText.trim()}
                className="rounded-full bg-[#D4AF37] px-5 py-1.5 text-xs font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030] disabled:opacity-40">
                Post
              </button>
            </div>
          </div>

          {activeTag && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-neutral-500">Filtering by</span>
              <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white">
                #{activeTag}
              </span>
              <button
                type="button"
                onClick={() => setActiveTag(null)}
                className="text-xs text-neutral-400 underline">
                Clear
              </button>
            </div>
          )}

          {visiblePosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <Link
                  href={`/creator/${post.author.id}`}
                  className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/creator/${post.author.id}`}
                    className="truncate text-sm font-semibold text-neutral-900 hover:underline">
                    {post.author.name}
                  </Link>
                  <p className="truncate text-xs capitalize text-neutral-400">
                    {post.author.title} · {post.timestamp}
                  </p>
                </div>
                {post.author.id !== 'demo-user' && (
                  <button
                    type="button"
                    onClick={() => toggleConnect(post.author.id)}
                    className={`flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      connected[post.author.id]
                        ? 'border-neutral-200 text-neutral-400'
                        : 'border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white'
                    }`}>
                    {connected[post.author.id] ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Connected
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-3.5 w-3.5" /> Connect
                      </>
                    )}
                  </button>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                {post.caption}
              </p>

              <button
                type="button"
                onClick={() => setLightboxPost(post)}
                className="relative mt-4 block aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100">
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  className="object-cover"
                />
              </button>

              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(tag)}
                      className="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-[#D4AF37]/10 hover:text-[#a8862a]">
                      #{tag}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center gap-6 border-t border-neutral-100 pt-3">
                <motion.button
                  whileTap={{ scale: 1.3 }}
                  type="button"
                  onClick={() => toggleLike(post.id)}
                  className="flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                  <Heart
                    size={18}
                    className={likedPosts[post.id] ? 'fill-red-500 text-red-500' : ''}
                  />
                  {post.likes.toLocaleString()}
                </motion.button>
                <button
                  type="button"
                  onClick={() => setLightboxPost(post)}
                  className="flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                  <MessageCircle size={18} /> {post.comments.length}
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                  <Share2 size={18} /> Share
                </button>
                <motion.button
                  whileTap={{ scale: 1.3 }}
                  type="button"
                  onClick={() => toggleSave(post.id)}
                  className="ml-auto text-neutral-400 transition-colors hover:text-neutral-900"
                  aria-label="Save post">
                  <Bookmark
                    size={18}
                    className={savedPosts[post.id] ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}
                  />
                </motion.button>
              </div>

              {post.comments.length > 0 && (
                <div className="mt-3 space-y-2 border-t border-neutral-100 pt-3">
                  {post.comments.slice(-2).map((c) => (
                    <div key={c.id} className="text-sm">
                      <span className="font-semibold text-neutral-900">
                        {c.author}
                      </span>{' '}
                      <span className="text-neutral-600">{c.text}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 flex items-center gap-2">
                <input
                  value={commentDrafts[post.id] || ''}
                  onChange={(e) =>
                    setCommentDrafts((prev) => ({
                      ...prev,
                      [post.id]: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => e.key === 'Enter' && addComment(post.id)}
                  placeholder="Add a comment..."
                  className="flex-1 rounded-full bg-neutral-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
                />
                <button
                  type="button"
                  onClick={() => addComment(post.id)}
                  aria-label="Send comment"
                  className="rounded-full bg-neutral-900 p-2 text-white transition-colors hover:bg-neutral-800">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" /> People you may know
            </div>
            <div className="space-y-3">
              {sidebar?.suggestions.map((p) => (
                <div key={p.id} className="flex items-center gap-3">
                  <Link
                    href={`/creator/${p.id}`}
                    className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                    <Image src={p.avatar} alt={p.name} fill className="object-cover" />
                  </Link>
                  <Link href={`/creator/${p.id}`} className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-neutral-900 hover:underline">
                      {p.name}
                    </div>
                    <div className="truncate text-[11px] text-neutral-400">
                      {p.mutualConnections} mutual connections
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleConnect(p.id)}
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                      connected[p.id]
                        ? 'border-neutral-200 text-neutral-400'
                        : 'border-neutral-900 text-neutral-900'
                    }`}>
                    {connected[p.id] ? 'Connected' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
              <TrendingUp className="h-4 w-4 text-[#D4AF37]" /> Trending
            </div>
            <div className="space-y-2">
              {sidebar?.trending.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTag(t.tag)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs hover:bg-neutral-50">
                  <span className="font-medium text-[#a8862a]">#{t.tag}</span>
                  <span className="text-neutral-400">
                    {t.posts.toLocaleString()} posts
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
              <Calendar className="h-4 w-4 text-[#D4AF37]" /> Upcoming Events
            </div>
            <div className="space-y-3">
              {sidebar?.upcomingEvents.map((e) => (
                <div key={e.id} className="text-xs">
                  <div className="font-medium text-neutral-900">{e.name}</div>
                  <div className="text-neutral-400">
                    {e.date} · {e.attendees.toLocaleString()} attending
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox / project detail modal */}
      {lightboxPost && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxPost(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl bg-white sm:grid-cols-[1.4fr_1fr]">
            <div className="relative h-64 sm:h-auto">
              <Image
                src={lightboxPost.image}
                alt={lightboxPost.caption}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex max-h-[90vh] flex-col p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative h-8 w-8 overflow-hidden rounded-full">
                    <Image
                      src={lightboxPost.author.avatar}
                      alt={lightboxPost.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-sm font-semibold text-neutral-900">
                    {lightboxPost.author.name}
                  </div>
                </div>
                <button type="button" onClick={() => setLightboxPost(null)}>
                  <X className="h-5 w-5 text-neutral-400" />
                </button>
              </div>
              <p className="text-sm text-neutral-700">{lightboxPost.caption}</p>
              <div className="mt-4 flex-1 space-y-3 overflow-y-auto border-t border-neutral-100 pt-3">
                {lightboxPost.comments.length === 0 && (
                  <p className="text-xs text-neutral-400">
                    No comments yet -- be the first to say something.
                  </p>
                )}
                {lightboxPost.comments.map((c) => (
                  <div key={c.id} className="text-sm">
                    <span className="font-semibold text-neutral-900">
                      {c.author}
                    </span>{' '}
                    <span className="text-neutral-600">{c.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-neutral-100 pt-3">
                <input
                  value={commentDrafts[lightboxPost.id] || ''}
                  onChange={(e) =>
                    setCommentDrafts((prev) => ({
                      ...prev,
                      [lightboxPost.id]: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      addComment(lightboxPost.id);
                      setLightboxPost((prev) =>
                        prev
                          ? {
                              ...prev,
                              comments: [
                                ...prev.comments,
                                {
                                  id: `local-${Date.now()}`,
                                  author: 'You',
                                  avatar: '/images/about-us/about-us-2.jpg',
                                  text: commentDrafts[lightboxPost.id],
                                },
                              ],
                            }
                          : prev,
                      );
                    }
                  }}
                  placeholder="Add a comment..."
                  className="flex-1 rounded-full bg-neutral-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
