import { create } from 'zustand';
import { supabase } from '../config/supabase';
import { User } from '@supabase/supabase-js';

interface Profile {
  id: string;
  user_id: string;
  username: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  cover_url: string | null;
  skills: string[] | null;
  interests: string[] | null;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

interface AuthState {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setProfile: (profile: Profile | null) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, username: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  fetchProfile: (userId: string) => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isLoading: true,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: user ? get().isLoading : false }),

  setProfile: (profile) => set({ profile }),

  signIn: async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        set({ user: data.user, isAuthenticated: true });
        await get().fetchProfile(data.user.id);
      }
    } catch (error: any) {
      throw new Error(error.message || 'Failed to sign in');
    }
  },

  signUp: async (email: string, password: string, username: string, fullName: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
            full_name: fullName,
          },
        },
      });

      if (error) throw error;

      if (data.user && data.session) {
        set({ user: data.user, isAuthenticated: true });
        await get().fetchProfile(data.user.id);
      } else {
        set({ user: null, profile: null, isAuthenticated: false, isLoading: false });
      }
    } catch (error: any) {
      throw new Error(error.message || 'Failed to sign up');
    }
  },

  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null, profile: null, isAuthenticated: false });
    } catch (error: any) {
      throw new Error(error.message || 'Failed to sign out');
    }
  },

  fetchProfile: async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        set({ profile: data, isLoading: false });
        return;
      }

      const user = get().user;
      if (!user || user.id !== userId) {
        set({ profile: null, isLoading: false });
        return;
      }

      const emailUsername = user.email?.split('@')[0] || `user_${userId.slice(0, 8)}`;
      const username = user.user_metadata?.username || emailUsername;
      const fullName = user.user_metadata?.full_name || username;

      const { data: createdProfile, error: createError } = await supabase
        .from('profiles')
        .insert({
          user_id: userId,
          username,
          full_name: fullName,
          bio: null,
          avatar_url: null,
          cover_url: null,
          skills: [],
          interests: [],
          is_admin: false,
        })
        .select()
        .single();

      if (createError) throw createError;
      set({ profile: createdProfile, isLoading: false });
    } catch (error: any) {
      console.error('Error fetching profile:', error);
      set({ profile: null, isLoading: false });
    }
  },

  updateProfile: async (updates: Partial<Profile>) => {
    try {
      const user = get().user;
      if (!user) throw new Error('No user logged in');

      const { data, error } = await supabase
        .from('profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      set({ profile: data });
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update profile');
    }
  },

  resetPassword: async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to send reset email');
    }
  },
}));
