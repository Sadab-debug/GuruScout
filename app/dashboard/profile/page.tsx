import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ProfileForm } from './profile-form'

export default async function ProfilePage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'teacher') {
        return (
            <div className="p-8 text-center">
                <h2 className="text-2xl font-bold">Access Denied</h2>
                <p className="text-muted-foreground">Only teachers can access this page.</p>
            </div>
        )
    }

    const { data: details } = await supabase
        .from('teacher_details')
        .select('*')
        .eq('id', user.id)
        .single()

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Edit Profile</h1>
            <ProfileForm profile={profile} details={details || {}} />
        </div>
    )
}
