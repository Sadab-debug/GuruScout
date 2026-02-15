import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { approveTeacher, deleteTeacher } from './actions'

export default async function AdminPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') {
        return (
            <div className="p-8 text-center text-red-500">
                Access Denied. Admins only.
            </div>
        )
    }

    const { data: pendingTeachers } = await supabase
        .from('teacher_details')
        .select(`
        *,
        profiles:id (full_name, email)
    `)
        .eq('is_approved', false)

    return (
        <div className="container mx-auto py-8">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <div className="space-y-6">
                <h2 className="text-xl font-semibold">Pending Approvals</h2>
                {pendingTeachers?.length === 0 && <p className="text-muted-foreground">No pending approvals.</p>}
                {pendingTeachers?.map((teacher: any) => (
                    <Card key={teacher.id}>
                        <CardHeader>
                            <CardTitle>{teacher.profiles?.full_name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex justify-between items-center">
                            <div>
                                <p className="text-sm">{teacher.location}</p>
                                <p className="text-sm text-muted-foreground">{teacher.profiles?.email}</p>
                                <div className="mt-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded inline-block">
                                    Pending
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <form action={async () => {
                                    'use server'
                                    await approveTeacher(teacher.id)
                                }}>
                                    <Button size="sm">Approve</Button>
                                </form>
                                <form action={async () => {
                                    'use server'
                                    await deleteTeacher(teacher.id)
                                }}>
                                    <Button size="sm" variant="destructive">Reject</Button>
                                </form>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
