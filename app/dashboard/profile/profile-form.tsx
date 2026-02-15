'use client'

import { useActionState } from 'react'
import { updateProfile } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { useEffect } from 'react'

const initialState = {
    message: '',
    error: '',
}

export function ProfileForm({ profile, details }: { profile: any; details: any }) {
    const [state, formAction, pending] = useActionState(updateProfile, initialState)

    useEffect(() => {
        if (state?.message) {
            toast.success(state.message)
        }
        if (state?.error) {
            toast.error(state.error)
        }
    }, [state])

    return (
        <Card>
            <CardHeader>
                <CardTitle>Teacher Profile</CardTitle>
                <CardDescription>
                    Update your public profile information.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={formAction} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" name="fullName" defaultValue={profile?.full_name || ''} required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                            id="bio"
                            name="bio"
                            placeholder="Tell students about yourself..."
                            defaultValue={details?.bio || ''}
                            rows={4}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="subjects">Subjects (comma separated)</Label>
                        <Input
                            id="subjects"
                            name="subjects"
                            placeholder="Math, Physics, Chemistry"
                            defaultValue={details?.subjects?.join(', ') || ''}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="experienceYears">Experience (Years)</Label>
                            <Input
                                id="experienceYears"
                                name="experienceYears"
                                type="number"
                                min="0"
                                defaultValue={details?.experience_years || 0}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="location">Location (City/District)</Label>
                            <Input
                                id="location"
                                name="location"
                                placeholder="New York, NY"
                                defaultValue={details?.location || ''}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="salaryMin">Min Salary (Hourly)</Label>
                            <Input
                                id="salaryMin"
                                name="salaryMin"
                                type="number"
                                min="0"
                                defaultValue={details?.salary_min || 0}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="salaryMax">Max Salary (Hourly)</Label>
                            <Input
                                id="salaryMax"
                                name="salaryMax"
                                type="number"
                                min="0"
                                defaultValue={details?.salary_max || 0}
                            />
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t">
                        <h3 className="font-medium text-lg">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="contactEmail">Contact Email</Label>
                                <Input
                                    id="contactEmail"
                                    name="contactEmail"
                                    type="email"
                                    defaultValue={details?.contact_email || profile?.email || ''} // Fallback to auth email? need to fetch auth email or just use contact_email
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contactPhone">Phone</Label>
                                <Input
                                    id="contactPhone"
                                    name="contactPhone"
                                    type="tel"
                                    defaultValue={details?.contact_phone || ''}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contactWhatsapp">WhatsApp</Label>
                                <Input
                                    id="contactWhatsapp"
                                    name="contactWhatsapp"
                                    type="tel"
                                    defaultValue={details?.contact_whatsapp || ''}
                                />
                            </div>
                        </div>
                    </div>

                    <Button type="submit" disabled={pending}>
                        {pending ? 'Saving...' : 'Save Changes'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
