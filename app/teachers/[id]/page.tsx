import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default async function TeacherProfilePage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const supabase = await createClient()
    const { id } = await params

    const { data: teacher, error } = await supabase
        .from('teacher_details')
        .select(`
      *,
      profiles:id (
        full_name,
        avatar_url,
        role
      )
    `)
        .eq('id', id)
        .single()

    if (error || !teacher) {
        notFound()
    }

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="max-w-3xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                    <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center text-4xl font-bold">
                        {teacher.profiles?.full_name?.[0] || 'T'}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">{teacher.profiles?.full_name}</h1>
                        <p className="text-muted-foreground mt-2">{teacher.location}</p>
                    </div>
                    <div className="md:ml-auto">
                        <Button asChild size="lg">
                            <a href={`mailto:${teacher.contact_email}?subject=Inquiry from Teacher Platform`}>
                                Contact Me
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Details Cards */}
                <div className="grid gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>About Me</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap">{teacher.bio || "No bio provided."}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Subjects & Skills</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {teacher.subjects?.map((subject: string) => (
                                    <Badge key={subject} className="text-base py-1 px-3">
                                        {subject}
                                    </Badge>
                                ))}
                                {!teacher.subjects?.length && <p className="text-muted-foreground">No subjects listed.</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Experience</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-xl font-semibold">{teacher.experience_years} Years</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Rate</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-xl font-semibold">
                                    {teacher.salary_min} - {teacher.salary_max} <span className="text-sm font-normal text-muted-foreground">/ hour</span>
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {teacher.contact_email && (
                                <div>
                                    <span className="font-medium">Email: </span>
                                    <a href={`mailto:${teacher.contact_email}`} className="text-primary hover:underline">{teacher.contact_email}</a>
                                </div>
                            )}
                            {teacher.contact_phone && (
                                <div>
                                    <span className="font-medium">Phone: </span>
                                    <a href={`tel:${teacher.contact_phone}`} className="hover:underline">{teacher.contact_phone}</a>
                                </div>
                            )}
                            {teacher.contact_whatsapp && (
                                <div>
                                    <span className="font-medium">WhatsApp: </span>
                                    <a href={`https://wa.me/${teacher.contact_whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">Chat on WhatsApp</a>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
