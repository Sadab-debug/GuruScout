import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!url || !key) {
        // Mock client to prevent crash when env vars are missing
        return {
            auth: {
                getUser: async () => ({ data: { user: null }, error: null }),
                onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } }),
                signInWithPassword: async () => ({ error: { message: 'Supabase not configured' } }),
                signUp: async () => ({ error: { message: 'Supabase not configured' }, data: { user: null } }),
                signOut: async () => ({ error: null }),
            },
            from: () => ({
                select: () => ({
                    eq: () => ({
                        single: async () => ({ data: null, error: null }),
                    }),
                    single: async () => ({ data: null, error: null }),
                    order: () => ({ data: [], error: null }),
                }),
                insert: async () => ({ error: { message: 'Supabase not configured' } }),
                update: async () => ({ error: { message: 'Supabase not configured' } }),
                upsert: async () => ({ error: { message: 'Supabase not configured' } }),
                delete: async () => ({ error: { message: 'Supabase not configured' } }),
            })
        } as any
    }

    return createBrowserClient(url, key)
}
