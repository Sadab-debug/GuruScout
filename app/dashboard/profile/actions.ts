'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

type State = {
    message?: string
    error?: string
}

export async function updateProfile(prevState: State, formData: FormData) {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Not authenticated' }
    }

    const fullName = formData.get('fullName') as string
    const bio = formData.get('bio') as string
    const subjects = (formData.get('subjects') as string).split(',').map(s => s.trim()).filter(s => s)
    const experienceYears = parseInt(formData.get('experienceYears') as string)
    const salaryMin = parseInt(formData.get('salaryMin') as string)
    const salaryMax = parseInt(formData.get('salaryMax') as string)
    const location = formData.get('location') as string
    const contactEmail = formData.get('contactEmail') as string
    const contactPhone = formData.get('contactPhone') as string
    const contactWhatsapp = formData.get('contactWhatsapp') as string

    // Update profiles table
    const { error: profileError } = await supabase
        .from('profiles')
        .update({ full_name: fullName, updated_at: new Date().toISOString() })
        .eq('id', user.id)

    if (profileError) {
        return { error: 'Failed to update profile name' }
    }

    // Update teacher_details table
    // First check if it exists (it should if created on signup, but let's be safe with upsert)
    const { error: detailsError } = await supabase
        .from('teacher_details')
        .upsert({
            id: user.id,
            bio,
            subjects,
            experience_years: isNaN(experienceYears) ? 0 : experienceYears,
            salary_min: isNaN(salaryMin) ? 0 : salaryMin,
            salary_max: isNaN(salaryMax) ? 0 : salaryMax,
            location,
            contact_email: contactEmail,
            contact_phone: contactPhone,
            contact_whatsapp: contactWhatsapp,
        })

    if (detailsError) {
        console.error(detailsError)
        return { error: 'Failed to update teacher details' }
    }

    revalidatePath('/dashboard/profile')
    return { message: 'Profile updated successfully' }
}
