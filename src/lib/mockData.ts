// Mock data for demo purposes
export const mockUsers = [
  { id: '1', email: 'alice@demo.com', username: 'alice', status: 'online' },
  { id: '2', email: 'bob@demo.com', username: 'bob', status: 'online' },
  { id: '3', email: 'charlie@demo.com', username: 'charlie', status: 'offline' },
  { id: '4', email: 'diana@demo.com', username: 'diana', status: 'online' },
  { id: '5', email: 'eve@demo.com', username: 'eve', status: 'offline' },
];

export const mockConversations = [
  {
    id: 'conv-1',
    participants: ['demo-user-123', '1'],
    lastMessage: 'Hey, how are you?',
    lastMessageTime: new Date(Date.now() - 3600000).toISOString(),
    unread: 2,
  },
  {
    id: 'conv-2',
    participants: ['demo-user-123', '2'],
    lastMessage: 'Let me know your thoughts',
    lastMessageTime: new Date(Date.now() - 7200000).toISOString(),
    unread: 0,
  },
];

export const mockMessages = {
  'conv-1': [
    { id: 'm1', sender_id: '1', content: 'Hey there! 👋', created_at: new Date(Date.now() - 3600000).toISOString() },
    { id: 'm2', sender_id: 'demo-user-123', content: 'Hi! How are you doing?', created_at: new Date(Date.now() - 3500000).toISOString() },
    { id: 'm3', sender_id: '1', content: 'Doing great! Just finished a project', created_at: new Date(Date.now() - 3400000).toISOString() },
    { id: 'm4', sender_id: 'demo-user-123', content: 'That sounds awesome! Tell me more 🚀', created_at: new Date(Date.now() - 3300000).toISOString() },
    { id: 'm5', sender_id: '1', content: 'It\'s a chat application with real-time messaging', created_at: new Date(Date.now() - 3200000).toISOString() },
    { id: 'm6', sender_id: 'demo-user-123', content: 'Oh nice! I love building chat apps', created_at: new Date(Date.now() - 3100000).toISOString() },
    { id: 'm7', sender_id: '1', content: 'Hey, how are you?', created_at: new Date(Date.now() - 3600000).toISOString() },
  ],
  'conv-2': [
    { id: 'm1', sender_id: '2', content: 'Hey! Did you check the latest updates?', created_at: new Date(Date.now() - 7200000).toISOString() },
    { id: 'm2', sender_id: 'demo-user-123', content: 'Not yet, what\'s new?', created_at: new Date(Date.now() - 7100000).toISOString() },
    { id: 'm3', sender_id: '2', content: 'There\'s a new feature for real-time notifications', created_at: new Date(Date.now() - 7000000).toISOString() },
    { id: 'm4', sender_id: '2', content: 'Let me know your thoughts', created_at: new Date(Date.now() - 6900000).toISOString() },
  ],
};
