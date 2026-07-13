import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — dealer operator, podcaster, musician, and lifelong student of success.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="If I can do it, anyone can"
        description="A lifelong student sharing the ideas, books, mentors, and lessons that help ordinary people create extraordinary lives."
      />
      <section className="section-padding">
        <div className="container-narrow space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            If there&apos;s one thing I hope you take away from this website,
            it&apos;s this:
          </p>

          <blockquote className="border-l-2 border-brand-gold pl-6 font-heading text-xl leading-snug text-foreground md:text-2xl">
            I&apos;m not here to impress you. I&apos;m here to impress upon you
            that if I can do it, anyone can.
          </blockquote>

          <p>
            I&apos;ve spent my entire adult life obsessed with learning. Not
            because I had all the answers, but because I was searching for them.
            Every book, podcast, seminar, mentor, conversation, failure, and
            breakthrough became another piece of a puzzle I was trying to solve:
            How do ordinary people create extraordinary lives?
          </p>

          <p>
            My professional journey began in automobile sales. Through an
            unwavering commitment to personal development, leadership,
            communication, and the relentless pursuit of improvement, I worked
            my way from salesperson to executive manager. Along the way,
            I&apos;ve had the privilege of leading high-performing teams,
            helping dealerships achieve remarkable growth, and coaching
            countless people to become better professionals—and better versions
            of themselves.
          </p>

          <p>But the greatest lesson wasn&apos;t about selling cars.</p>

          <p className="font-heading text-xl leading-snug text-foreground md:text-2xl">
            It was discovering that success leaves clues.
          </p>

          <p>
            The principles that create exceptional results in business are often
            the same principles that create better relationships, stronger
            leadership, financial freedom, better health, and a more meaningful
            life. Those principles can be learned, practiced, and shared.
          </p>

          <p>That&apos;s why I created this website.</p>

          <p>
            Think of it as my personal knowledge hub—a carefully curated
            collection of the ideas, books, podcasts, videos, mentors, articles,
            and life lessons that have had the greatest impact on me. Instead of
            keeping decades of learning scattered across notebooks, bookmarks,
            and memories, I&apos;m putting it all in one place for anyone who
            wants to grow.
          </p>

          <p className="font-heading text-xl leading-snug text-foreground md:text-2xl">
            I&apos;m still a student.
          </p>

          <p>
            I still read every day. I still seek out great teachers. I still
            make mistakes. And I still believe that the person who wins in life
            is often the one who never stops learning.
          </p>

          <p>
            Outside of work, you&apos;ll usually find me playing blues guitar
            with my band, recording my podcast, or spending time with my family.
            Those passions remind me that mastery isn&apos;t a
            destination—it&apos;s a lifelong pursuit.
          </p>

          <p>My hope is simple.</p>

          <p>
            Somewhere on this website you&apos;ll discover one idea, one book,
            one podcast, one quote, one habit, or one conversation that changes
            the trajectory of your life the way others changed mine.
          </p>

          <p>
            If that happens, then this entire project will have been worth it.
          </p>

          <p>Welcome. I&apos;m glad you&apos;re here.</p>
        </div>
      </section>
    </>
  );
}
