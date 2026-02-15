import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex items-center justify-center bg-gradient-to-b from-background to-muted/50">
          <div className="container px-4 md:px-6 text-center space-y-8">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
              Find Your Perfect Teacher
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Connect with experienced educators tailored to your needs. From language learning to advanced sciences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="h-12 px-8 text-lg">
                <Link href="/teachers">Find a Teacher</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8 text-lg">
                <Link href="/signup">Join as a Teacher</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background flex items-center justify-center">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-3 text-center">
              <div className="space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                  🔍
                </div>
                <h3 className="text-xl font-bold">Search & Filter</h3>
                <p className="text-muted-foreground">Easily find teachers based on subject, location, and budget.</p>
              </div>
              <div className="space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                  🎓
                </div>
                <h3 className="text-xl font-bold">Verified Profiles</h3>
                <p className="text-muted-foreground">Each teacher provides detailed information about their experience.</p>
              </div>
              <div className="space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                  💬
                </div>
                <h3 className="text-xl font-bold">Direct Contact</h3>
                <p className="text-muted-foreground">Connect directly via Email, Phone, or WhatsApp. No hidden fees.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="py-6 border-t text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} TeacherPlatform. All rights reserved.
      </footer>
    </div>
  )
}
