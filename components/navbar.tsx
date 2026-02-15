import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { logout } from '@/app/(auth)/actions'

export async function Navbar() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="text-xl font-bold tracking-tight text-primary">
                    TeacherPlatform
                </Link>
                <nav className="flex items-center gap-6 text-sm font-medium">
                    <Link href="/teachers" className="transition-colors hover:text-foreground/80">
                        Find Teachers
                    </Link>
                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard" className="transition-colors hover:text-foreground/80">
                                Dashboard
                            </Link>
                            <form action={logout}>
                                <Button variant="ghost" size="sm">Logout</Button>
                            </form>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link href="/login">
                                <Button variant="ghost" size="sm">Login</Button>
                            </Link>
                            <Link href="/signup">
                                <Button size="sm">Sign Up</Button>
                            </Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    )
}
