# API Reference - SocialHub

Complete reference for Supabase integration and API usage.

## 🔐 Authentication

### Sign Up
```typescript
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
  options: {
    data: {
      username: 'johndoe',
      full_name: 'John Doe',
    },
  },
});
```

### Sign In
```typescript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123',
});
```

### Sign Out
```typescript
const { error } = await supabase.auth.signOut();
```

### Get Session
```typescript
const { data: { session } } = await supabase.auth.getSession();
```

### Reset Password
```typescript
const { error } = await supabase.auth.resetPasswordForEmail(
  'user@example.com',
  {
    redirectTo: 'https://yourapp.com/reset-password',
  }
);
```

---

## 👤 Profiles

### Get Profile
```typescript
const { data, error } = await supabase
  .from('profiles')
  .select('*')
  .eq('user_id', userId)
  .single();
```

### Update Profile
```typescript
const { data, error } = await supabase
  .from('profiles')
  .update({
    full_name: 'John Doe',
    bio: 'Software Developer',
    skills: ['React', 'TypeScript'],
    interests: ['Tech', 'Design'],
  })
  .eq('user_id', userId);
```

### Search Users
```typescript
const { data, error } = await supabase
  .from('profiles')
  .select('*')
  .ilike('username', `%${searchTerm}%`)
  .limit(10);
```

---

## 📝 Posts

### Create Post
```typescript
const { data, error } = await supabase
  .from('posts')
  .insert([
    {
      user_id: userId,
      content: 'Post content here',
      images: ['url1', 'url2'],
      hashtags: ['#tag1', '#tag2'],
      is_ai_generated: false,
    },
  ])
  .select();
```

### Get Feed Posts
```typescript
const { data, error } = await supabase
  .from('posts')
  .select(`
    *,
    profiles:user_id (
      username,
      full_name,
      avatar_url
    )
  `)
  .order('created_at', { ascending: false })
  .range(0, 9); // Pagination
```

### Update Post
```typescript
const { data, error } = await supabase
  .from('posts')
  .update({
    content: 'Updated content',
    updated_at: new Date().toISOString(),
  })
  .eq('id', postId)
  .eq('user_id', userId);
```

### Delete Post
```typescript
const { error } = await supabase
  .from('posts')
  .delete()
  .eq('id', postId)
  .eq('user_id', userId);
```

### Get User Posts
```typescript
const { data, error } = await supabase
  .from('posts')
  .select('*')
  .eq('user_id', userId)
  .order('created_at', { ascending: false });
```

---

## ❤️ Likes

### Like Post
```typescript
const { data, error } = await supabase
  .from('likes')
  .insert([
    {
      post_id: postId,
      user_id: userId,
    },
  ]);

// Update likes count
await supabase.rpc('increment_likes', { post_id: postId });
```

### Unlike Post
```typescript
const { error } = await supabase
  .from('likes')
  .delete()
  .eq('post_id', postId)
  .eq('user_id', userId);

// Update likes count
await supabase.rpc('decrement_likes', { post_id: postId });
```

### Check If Liked
```typescript
const { data, error } = await supabase
  .from('likes')
  .select('id')
  .eq('post_id', postId)
  .eq('user_id', userId)
  .single();

const isLiked = !!data;
```

### Get Post Likes
```typescript
const { data, error } = await supabase
  .from('likes')
  .select(`
    *,
    profiles:user_id (
      username,
      full_name,
      avatar_url
    )
  `)
  .eq('post_id', postId);
```

---

## 💬 Comments

### Create Comment
```typescript
const { data, error } = await supabase
  .from('comments')
  .insert([
    {
      post_id: postId,
      user_id: userId,
      content: 'Comment text',
    },
  ])
  .select();
```

### Get Post Comments
```typescript
const { data, error } = await supabase
  .from('comments')
  .select(`
    *,
    profiles:user_id (
      username,
      full_name,
      avatar_url
    )
  `)
  .eq('post_id', postId)
  .order('created_at', { ascending: true });
```

### Delete Comment
```typescript
const { error } = await supabase
  .from('comments')
  .delete()
  .eq('id', commentId)
  .eq('user_id', userId);
```

---

## 👥 Followers

### Follow User
```typescript
const { data, error } = await supabase
  .from('followers')
  .insert([
    {
      follower_id: currentUserId,
      following_id: targetUserId,
    },
  ]);
```

### Unfollow User
```typescript
const { error } = await supabase
  .from('followers')
  .delete()
  .eq('follower_id', currentUserId)
  .eq('following_id', targetUserId);
```

### Get Followers
```typescript
const { data, error } = await supabase
  .from('followers')
  .select(`
    follower_id,
    profiles:follower_id (
      username,
      full_name,
      avatar_url
    )
  `)
  .eq('following_id', userId);
```

### Get Following
```typescript
const { data, error } = await supabase
  .from('followers')
  .select(`
    following_id,
    profiles:following_id (
      username,
      full_name,
      avatar_url
    )
  `)
  .eq('follower_id', userId);
```

### Check If Following
```typescript
const { data, error } = await supabase
  .from('followers')
  .select('id')
  .eq('follower_id', currentUserId)
  .eq('following_id', targetUserId)
  .single();

const isFollowing = !!data;
```

---

## 💾 Saved Posts

### Save Post
```typescript
const { data, error } = await supabase
  .from('saved_posts')
  .insert([
    {
      user_id: userId,
      post_id: postId,
    },
  ]);
```

### Unsave Post
```typescript
const { error } = await supabase
  .from('saved_posts')
  .delete()
  .eq('user_id', userId)
  .eq('post_id', postId);
```

### Get Saved Posts
```typescript
const { data, error } = await supabase
  .from('saved_posts')
  .select(`
    *,
    posts:post_id (
      *,
      profiles:user_id (
        username,
        full_name,
        avatar_url
      )
    )
  `)
  .eq('user_id', userId)
  .order('created_at', { ascending: false });
```

---

## 💌 Messages

### Send Message
```typescript
const { data, error } = await supabase
  .from('messages')
  .insert([
    {
      sender_id: senderId,
      receiver_id: receiverId,
      content: 'Message text',
    },
  ])
  .select();
```

### Get Conversations
```typescript
const { data, error } = await supabase
  .from('messages')
  .select(`
    *,
    sender:sender_id (username, full_name, avatar_url),
    receiver:receiver_id (username, full_name, avatar_url)
  `)
  .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
  .order('created_at', { ascending: false });
```

### Mark as Read
```typescript
const { error } = await supabase
  .from('messages')
  .update({ is_read: true })
  .eq('receiver_id', userId)
  .eq('is_read', false);
```

---

## 🔔 Notifications

### Create Notification
```typescript
const { data, error } = await supabase
  .from('notifications')
  .insert([
    {
      user_id: targetUserId,
      type: 'like', // 'like', 'comment', 'follow', 'mention'
      content: 'John liked your post',
      from_user_id: currentUserId,
      post_id: postId,
    },
  ]);
```

### Get Notifications
```typescript
const { data, error } = await supabase
  .from('notifications')
  .select(`
    *,
    from_user:from_user_id (username, full_name, avatar_url),
    post:post_id (content)
  `)
  .eq('user_id', userId)
  .order('created_at', { ascending: false })
  .limit(50);
```

### Mark Notification as Read
```typescript
const { error } = await supabase
  .from('notifications')
  .update({ is_read: true })
  .eq('id', notificationId);
```

### Get Unread Count
```typescript
const { count, error } = await supabase
  .from('notifications')
  .select('*', { count: 'exact', head: true })
  .eq('user_id', userId)
  .eq('is_read', false);
```

---

## 📁 Storage

### Upload Avatar
```typescript
const { data, error } = await supabase.storage
  .from('avatars')
  .upload(`${userId}/avatar.jpg`, file, {
    cacheControl: '3600',
    upsert: true,
  });

// Get public URL
const { data: urlData } = supabase.storage
  .from('avatars')
  .getPublicUrl(`${userId}/avatar.jpg`);
```

### Upload Post Image
```typescript
const fileName = `${userId}/${Date.now()}.jpg`;
const { data, error } = await supabase.storage
  .from('posts')
  .upload(fileName, file);

// Get public URL
const { data: urlData } = supabase.storage
  .from('posts')
  .getPublicUrl(fileName);
```

### Delete Image
```typescript
const { error } = await supabase.storage
  .from('posts')
  .remove([filePath]);
```

---

## 📊 Analytics

### Get User Stats
```typescript
// Get post count
const { count: postCount } = await supabase
  .from('posts')
  .select('*', { count: 'exact', head: true })
  .eq('user_id', userId);

// Get followers count
const { count: followersCount } = await supabase
  .from('followers')
  .select('*', { count: 'exact', head: true })
  .eq('following_id', userId);

// Get following count
const { count: followingCount } = await supabase
  .from('followers')
  .select('*', { count: 'exact', head: true })
  .eq('follower_id', userId);
```

---

## 🔍 Search

### Search Everything
```typescript
// Search users
const { data: users } = await supabase
  .from('profiles')
  .select('*')
  .or(`username.ilike.%${query}%,full_name.ilike.%${query}%`)
  .limit(5);

// Search posts
const { data: posts } = await supabase
  .from('posts')
  .select('*, profiles(*)')
  .ilike('content', `%${query}%`)
  .limit(10);

// Search hashtags
const { data: hashtagPosts } = await supabase
  .from('posts')
  .select('*, profiles(*)')
  .contains('hashtags', [query])
  .limit(10);
```

---

## 🔄 Real-time Subscriptions

### Subscribe to New Posts
```typescript
const subscription = supabase
  .channel('posts')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'posts',
    },
    (payload) => {
      console.log('New post:', payload.new);
    }
  )
  .subscribe();

// Unsubscribe
subscription.unsubscribe();
```

### Subscribe to Messages
```typescript
const subscription = supabase
  .channel('messages')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `receiver_id=eq.${userId}`,
    },
    (payload) => {
      console.log('New message:', payload.new);
    }
  )
  .subscribe();
```

### Subscribe to Notifications
```typescript
const subscription = supabase
  .channel('notifications')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'notifications',
      filter: `user_id=eq.${userId}`,
    },
    (payload) => {
      console.log('New notification:', payload.new);
    }
  )
  .subscribe();
```

---

## 🛡️ Row Level Security (RLS)

### Example Policies

#### Posts - Users can only update their own posts
```sql
CREATE POLICY "Users can update own posts" ON posts
  FOR UPDATE USING (auth.uid() = user_id);
```

#### Messages - Users can only view their messages
```sql
CREATE POLICY "Users can view their messages" ON messages
  FOR SELECT USING (
    auth.uid() = sender_id OR 
    auth.uid() = receiver_id
  );
```

---

## ⚠️ Error Handling

### Standard Error Response
```typescript
interface SupabaseError {
  message: string;
  details: string;
  hint: string;
  code: string;
}

// Usage
const { data, error } = await supabase
  .from('posts')
  .select('*');

if (error) {
  console.error('Error:', error.message);
  // Handle specific errors
  if (error.code === 'PGRST116') {
    // No rows returned
  }
}
```

---

## 🎯 Best Practices

### 1. Always Check for Errors
```typescript
const { data, error } = await supabase.from('table').select();
if (error) {
  // Handle error
  return;
}
// Use data
```

### 2. Use Select Specific Fields
```typescript
// Good
.select('id, name, email')

// Avoid
.select('*')
```

### 3. Implement Pagination
```typescript
const { data } = await supabase
  .from('posts')
  .select('*')
  .range(start, end);
```

### 4. Use Indexes for Searches
```sql
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);
```

### 5. Batch Operations
```typescript
// Insert multiple records
const { data, error } = await supabase
  .from('posts')
  .insert([post1, post2, post3]);
```

---

## 📝 Type Safety

### Define Types
```typescript
interface Post {
  id: string;
  user_id: string;
  content: string;
  images: string[] | null;
  created_at: string;
}

const { data } = await supabase
  .from('posts')
  .select('*')
  .returns<Post[]>();
```

---

## 🔧 Utility Functions

### Count Records
```typescript
const { count } = await supabase
  .from('posts')
  .select('*', { count: 'exact', head: true })
  .eq('user_id', userId);
```

### Check Existence
```typescript
const { data } = await supabase
  .from('likes')
  .select('id')
  .eq('post_id', postId)
  .eq('user_id', userId)
  .maybeSingle();

const exists = !!data;
```

---

This API reference covers all major Supabase operations used in SocialHub. For more details, visit the [Supabase Documentation](https://supabase.com/docs).
