
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, Users, Edit, Target, Puzzle, Ear, Book, Trophy, Check, Calendar, Laptop, Star } from "lucide-react";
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
 src="https://i.ibb.co/b3Dqb2Q/Lakyota-Education-1-1-750x500.png"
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

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">JFT-Basic Overview</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">About the Exam</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  The JFT-Basic assesses the Japanese language skills needed for daily life and work in Japan.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Purpose
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Measures practical communication skills for living and working in Japan, aligned with CEFR A2 level.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-6 h-6 text-primary" />
                    Target Audience
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Aimed at foreign nationals seeking to work in Japan, especially under the Specified Skilled Worker visa.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Laptop className="w-6 h-6 text-primary" />
                    Test Format
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Computer-Based Testing (CBT) with on-screen questions and audio via headphones.
                </CardContent>
              </Card>
            </div>
            <div className="mx-auto grid max-w-5xl gap-8 mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline">
                    <Puzzle className="w-6 h-6 text-primary" />
                    Exam Sections
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <BookOpen className="w-5 h-5 mt-1 text-accent" />
                      <div>
                        <h4 className="font-semibold text-foreground">Script & Vocabulary</h4>
                        <p>Meanings, usage, and kanji readings (~12 questions).</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Users className="w-5 h-5 mt-1 text-accent" />
                      <div>
                        <h4 className="font-semibold text-foreground">Conversation & Expression</h4>
                        <p>Grammar and expressions in everyday speech (~12 questions).</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Ear className="w-5 h-5 mt-1 text-accent" />
                      <div>
                        <h4 className="font-semibold text-foreground">Listening Comprehension</h4>
                        <p>Understanding conversations and announcements (~12 questions).</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Book className="w-5 h-5 mt-1 text-accent" />
                      <div>
                        <h4 className="font-semibold text-foreground">Reading Comprehension</h4>
                        <p>Interpreting simple texts like letters and signs (~12 questions).</p>
                      </div>
                    </li>
                  </ul>
                  <p className="mt-4 text-sm text-center text-muted-foreground font-medium">Total time is 60 minutes for the entire test.</p>
                </CardContent>
              </Card>
            </div>
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none mt-8">
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-6 h-6 text-primary" />
                    Scoring & Passing
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-2">
                   <div className="flex items-center gap-2"><Star className="h-4 w-4 text-accent"/> Scaled score from 10 to 250.</div>
                   <div className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent"/> A score of 200 or more is required to pass.</div>
                   <p className="text-xs pt-2">Section scores are provided for reference, but only the total score determines the result.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-primary" />
                    Accessibility
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-2">
                    <div className="flex items-center gap-2"><Check className="h-4 w-4 text-accent"/> Exams are offered frequently.</div>
                    <div className="flex items-center gap-2"><Check className="h-4 w-4 text-accent"/> Immediate score display after the test.</div>
                    <div className="flex items-center gap-2"><Check className="h-4 w-4 text-accent"/> Detailed reports available within days.</div>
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
