import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function TeachersPage({
    searchParams,
}: {
    searchParams: Promise<{
        subject?: string
        location?: string
        minPrice?: string
        maxPrice?: string
    }>
}) {
    const supabase = await createClient()
    const params = await searchParams

    interface Teacher {
        id: string
        subjects: string[] | null
        experience_years: number
        salary_min: number
        salary_max: number
        location: string | null
        bio: string | null
        profiles: {
            full_name: string | null
            avatar_url: string | null
            role: string
        } | null
    }

    let query = supabase
        .from('teacher_details')
        .select(`
      *,
      profiles:id (
        full_name,
        avatar_url,
        role
      )
    `)
    // .eq('is_approved', true) // Uncomment if admin approval is enforced. For now show all or check.

    if (params.subject) {
        query = query.contains('subjects', [params.subject])
    }
    if (params.location) {
        query = query.ilike('location', `%${params.location}%`)
    }
    if (params.minPrice) {
        query = query.gte('salary_min', parseInt(params.minPrice))
    }
    if (params.maxPrice) {
        query = query.lte('salary_max', parseInt(params.maxPrice))
    }

    const { data: teachers, error } = await query

    if (error) {
        console.error('Error fetching teachers:', error)
    }

    return (
        <div className="container mx-auto py-8">
            <h1 className="text-3xl font-bold mb-8">Find a Teacher</h1>

            {/* Filter Section - Basic Form using GET */}
            <div className="bg-card p-4 rounded-lg border mb-8">
                <form className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Input
                        name="subject"
                        placeholder="Subject (e.g. Math)"
                        defaultValue={params.subject}
                    />
                    <Input
                        name="location"
                        placeholder="Location"
                        defaultValue={params.location}
                    />
                    <div className="flex gap-2">
                        <Input
                            name="minPrice"
                            placeholder="Min Price"
                            type="number"
                            defaultValue={params.minPrice}
                        />
                        <Input
                            name="maxPrice"
                            placeholder="Max Price"
                            type="number"
                            defaultValue={params.maxPrice}
                        />
                    </div>
                    <Button type="submit">Search</Button>
                </form>
            </div>

            {/* Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers?.map((teacher: Teacher) => (
                    <Card key={teacher.id} className="flex flex-col">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold">
                                {teacher.profiles?.full_name?.[0] || 'T'}
                            </div>
                            <div>
                                <CardTitle>{teacher.profiles?.full_name}</CardTitle>
                                <div className="text-sm text-muted-foreground">{teacher.location}</div>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <div className="flex flex-wrap gap-2">
                                {teacher.subjects?.map((subject: string) => (
                                    <Badge key={subject} variant="secondary">{subject}</Badge>
                                ))}
                            </div>
                            <p className="text-sm line-clamp-3">{teacher.bio}</p>
                            <div className="text-sm font-medium">
                                {teacher.salary_min} - {teacher.salary_max} / hour
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href={`/teachers/${teacher.id}`}>View Profile</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
                {teachers?.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No teachers found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    )
}
