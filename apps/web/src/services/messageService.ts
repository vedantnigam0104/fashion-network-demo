/**
 * messageService.ts
 *
 * Mock service for the demo messenger. Same async/simulated-latency
 * pattern as landingService/feedService/profileService.
 */

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export interface ConversationSummary {
  id: string;
  participant: { id: string; name: string; avatar: string };
  lastMessage: string;
  lastSender: 'me' | 'them';
  timestamp: string;
  unread: number;
  online: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  time: string;
}

export const messageService = {
  getConversations: async (): Promise<ConversationSummary[]> => {
    await delay();
    const res = await fetch('/assets/json/conversations.json');
    return res.json();
  },
  getMessages: async (conversationId: string): Promise<ChatMessage[]> => {
    await delay(200);
    const res = await fetch('/assets/json/messages-by-conversation.json');
    const all = await res.json();
    return all[conversationId] ?? [];
  },
};
