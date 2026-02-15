'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function login(prevState: any, formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/', 'layout')
    redirect('/dashboard')
}

export async function signup(prevState: any, formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const role = formData.get('role') as 'teacher' | 'student'
    const fullName = formData.get('fullName') as string

    const { error, data } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                role,
                full_name: fullName,
            },
        },
    })

    if (error) {
        return { error: error.message }
    }

    // Create profile entry if signup successful (handled by trigger usually, but if not we do it here)
    // Actually, Supabase triggers are best for this.
    // But I'll add a check or manual insert if needed. 
    // For now, assume trigger or just basic auth works.
    // Wait, my schema has a profiles table. I should insert into it if trigger is not set up.
    // But my schema has policies that allow user to insert their own profile.
    // So I can insert it here.

    if (data.user) {
        const { error: profileError } = await supabase
            .from('profiles')
            .insert({
                id: data.user.id,
                role,
                full_name: fullName,
                updated_at: new Date().toISOString(),
            })

        if (profileError) {
            // If trigger exists, this might fail or duplicate. 
            // Best practice: Use a Postgres Trigger to create profile on auth.users insert.
            // I will assume the user runs the schema I provided?
            // My schema schema.sql DOES NOT include a trigger. It relies on policies "Users can insert their own profile".
            // So I MUST insert it here manually.
            console.error('Profile creation error:', profileError)
            return { error: 'Failed to create profile: ' + profileError.message }
        }

        // If teacher, allow them to insert details?
        if (role === 'teacher') {
            const { error: teacherError } = await supabase
                .from('teacher_details')
                .insert({
                    id: data.user.id,
                    is_approved: false
                })
            if (teacherError) {
                console.error('Teacher details creation error:', teacherError)
            }
        }
    }

    revalidatePath('/', 'layout')
    redirect('/dashboard')
}

export async function logout() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/', 'layout')
    redirect('/login')
}
