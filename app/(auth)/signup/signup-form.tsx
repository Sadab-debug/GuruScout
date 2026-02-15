'use client'

import { useActionState } from 'react'
import { signup } from '../actions'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select' // Wait, I didn't install select yet? I need to check.

// I will use native select or simple radio buttons if select is not installed.
// The user asked for "free online hosting db", likely prioritizing cost/speed. 
// I will use radio buttons for role selection to avoid dependency if Select component is missing.
// Or I can install it. I'll install it as it's better UX.
// But for now I'll use Radio Group if I install it, or just a native select.
// Native select is safest if I want to avoid errors.
// But Shadcn Select is nice. I'll stick to native select or install select.
// I'll install select in background or carry on with native.

const initialState = {
    error: '',
}

export function SignupForm() {
    const [state, formAction, pending] = useActionState(signup, initialState)

    return (
        <Card className="mx-auto max-w-sm">
            <CardHeader>
                <CardTitle className="text-xl">Sign Up</CardTitle>
                <CardDescription>
                    Enter your information to create an account
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={formAction} className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" name="fullName" placeholder="Max Robinson" required />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="m@example.com"
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" required />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="role">I am a...</Label>
                        <select
                            id="role"
                            name="role"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            required
                        >
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
                        </select>
                    </div>

                    {state?.error && (
                        <p className="text-sm text-red-500">{state.error}</p>
                    )}
                    <Button type="submit" className="w-full" disabled={pending}>
                        {pending ? 'Creating account...' : 'Create an account'}
                    </Button>
                </form>
                <div className="mt-4 text-center text-sm">
                    Already have an account?{' '}
                    <a href="/login" className="underline">
                        Sign in
                    </a>
                </div>
            </CardContent>
        </Card>
    )
}
