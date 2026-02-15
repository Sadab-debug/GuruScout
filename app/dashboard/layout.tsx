import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { logout } from '@/app/(auth)/actions'

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Fetch profile to know role
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    const role = profile?.role

    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
                <nav className="flex items-center gap-6 text-sm font-medium">
                    <Link href="/" className="font-bold text-lg">
                        TeacherPlatform
                    </Link>
                    <Link href="/dashboard" className="transition-colors hover:text-foreground/80">
                        Dashboard
                    </Link>
                    {role === 'teacher' && (
                        <Link href="/dashboard/profile" className="transition-colors hover:text-foreground/80">
                            My Profile
                        </Link>
                    )}
                    {role === 'student' && (
                        <Link href="/teachers" className="transition-colors hover:text-foreground/80">
                            Find Teachers
                        </Link>
                    )}
                </nav>
                <div className="ml-auto flex items-center gap-4">
                    <form action={logout}>
                        <Button variant="ghost" size="sm">
                            Logout
                        </Button>
                    </form>
                </div>
            </header>
            <main className="flex-1 p-6 md:p-10">{children}</main>
        </div>
    )
}
