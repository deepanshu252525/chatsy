import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { getUserConversations, type ConversationWithDetails } from '../lib/conversationHelpers';
import { mockConversations, mockMessages, mockUsers } from '../lib/mockData';

export function useConversations(userId: string | undefined) {
    const [conversations, setConversations] = useState<ConversationWithDetails[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!userId) {
            setLoading(false);
            return;
        }

        // Initial fetch
        fetchConversations();

        // Subscribe to new messages to update conversation list
        const messagesSubscription = supabase
            .channel('messages_channel')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages'
                },
                () => {
                    // Refresh conversations when a new message is received
                    fetchConversations();
                }
            )
            .subscribe();

        // Subscribe to new conversations
        const conversationsSubscription = supabase
            .channel('conversations_channel')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'conversation_participants',
                    filter: `user_id=eq.${userId}`
                },
                () => {
                    // Refresh conversations when user is added to a new conversation
                    fetchConversations();
                }
            )
            .subscribe();

        return () => {
            messagesSubscription.unsubscribe();
            conversationsSubscription.unsubscribe();
        };
    }, [userId]);

    async function fetchConversations() {
        if (!userId) return;

        setLoading(true);
        
        // Check if using demo session
        const demoSession = typeof window !== 'undefined' ? localStorage.getItem('demo_session') : null;
        
        if (demoSession && userId === 'demo-user-123') {
            // Use mock data for demo
            try {
                const demoConversations = mockConversations.map(conv => {
                    const otherUserId = conv.participants.find(p => p !== userId);
                    const otherUser = mockUsers.find(u => u.id === otherUserId);
                    const messages = mockMessages[conv.id as keyof typeof mockMessages] || [];
                    const lastMessage = messages[messages.length - 1];
                    
                    return {
                        id: conv.id,
                        participants: [
                            { id: userId },
                            { id: otherUserId, username: otherUser?.username, avatar_url: null, status: otherUser?.status }
                        ],
                        lastMessage: lastMessage ? {
                            content: lastMessage.content,
                            sender_id: lastMessage.sender_id,
                            created_at: lastMessage.created_at
                        } : null,
                        unread: conv.unread,
                        messages: messages
                    };
                });
                setConversations(demoConversations as ConversationWithDetails[]);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to load conversations'));
            }
        } else {
            const { conversations: data, error: err } = await getUserConversations(userId);
            if (err) {
                setError(err);
            } else {
                setConversations(data);
            }
        }
        setLoading(false);
    }

    return { conversations, loading, error, refetch: fetchConversations };
}
