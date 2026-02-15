'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function approveTeacher(teacherId: string) {
    const supabase = await createClient()

    // Check if admin
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return { error: 'Unauthorized' }

    const { error } = await supabase
        .from('teacher_details')
        .update({ is_approved: true })
        .eq('id', teacherId)

    if (error) return { error: 'Failed to approve' }

    revalidatePath('/admin')
    return { message: 'Approved' }
}

export async function deleteTeacher(teacherId: string) {
    const supabase = await createClient()

    // Check if admin
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return { error: 'Unauthorized' }

    // Delete profile (cascades to details)
    // Note: To delete auth user we need service_role key. For now we just delete the profile.

    const { error: dbError } = await supabase
        .from('profiles')
        .delete()
        .eq('id', teacherId)

    if (dbError) return { error: 'Failed to delete' }

    revalidatePath('/admin')
    return { message: 'Deleted' }
}
