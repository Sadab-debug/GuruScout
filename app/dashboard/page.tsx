import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user?.id)
        .single()

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                <h3 className="text-xl font-semibold leading-none tracking-tight">Welcome back, {profile?.full_name}!</h3>
                <p className="text-sm text-muted-foreground mt-2">
                    You are logged in as a {profile?.role}.
                </p>
            </div>
        </div>
    )
}
