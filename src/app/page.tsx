
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, Users, Edit } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Online Exam Platform
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Our platform provides a realistic exam simulation, helping you prepare with confidence. For teachers, we offer robust tools to create and manage exams.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/register?role=student">
                      Start as a Student
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/register?role=teacher">
                      Enter as a Teacher
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://firebasestudio.googleapis.com/v0/client-provided-images/user-img-3b6925e0-e374-4b53-911b-c689d08405a3"
                width="600"
                height="400"
                alt="Lakyota Education Hero Banner"
                data-ai-hint="education banner"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Succeed</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform is packed with features designed for both students and teachers to have a seamless exam experience.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    Flexible Exam Simulation
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Experience exams with authentic section structure, timing, and navigation rules.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-accent" />
                    Instant Scoring & Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Receive your score immediately after completion, with a clear pass/fail indicator.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit className="w-6 h-6 text-primary" />
                    Easy Exam Management
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Easily create, manage, and publish exams. Review student results and export data with ease.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; LinX Digital Solutions. All rights reserved.</p>
      </footer>
    </div>
  );
}
