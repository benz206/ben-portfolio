import Eyebrow from "@/components/Eyebrow";

export default function AboutSection() {
    return (
        <section
            id="home-next-section"
            className="relative flex items-center justify-center py-24 text-white home-section bg-noir-gradient-cool"
        >
            <div className="absolute inset-0 opacity-80 bg-noir-radial-cool" />

            <div className="relative z-10 flex w-11/12 max-w-3xl flex-col gap-8">
                <div className="flex flex-col gap-4">
                    <Eyebrow className="tracking-[0.3em] text-white/45">
                        About
                    </Eyebrow>
                    <h2 className="text-2xl font-semibold sm:text-3xl">
                        What I&apos;ve been working on
                    </h2>
                </div>

                <div className="flex flex-col gap-5 text-base font-light leading-relaxed text-white/70 text-pretty">
                    <p>
                        I&apos;m a Computer Engineering student at the
                        University of Waterloo. Since September 2025,
                        I&apos;ve been working at Grand Charter, a legal tech
                        startup in New York backed by 8VC, Bedrock, and
                        Kindred. I joined at seed as a full-stack intern and
                        ended up staying on past my first term.
                    </p>
                    <p>
                        Most of my work there is full-stack TypeScript,
                        Next.js, and Postgres across our five production apps
                        for attorneys, plaintiffs, and our own team.
                        Honestly, my favorite part has been the database work.
                        I got the queries behind our executive reports from 35
                        seconds down to 0.6, and I traced one post-release
                        slowdown to a recursive permissions query (8s to
                        0.06s). I also rebuilt lead attribution and routing
                        for our intake pipeline, which matches 1,500+ leads a
                        month to 40+ law firms. And I built Gmail and Outlook
                        integrations so client documents get imported
                        automatically. For one workers&apos; comp firm I
                        worked as a forward-deployed engineer, turning
                        attorney notes in Salesforce into billable fee
                        exhibits. I also co-built Benches, a job board and
                        applicant tracker we now actually recruit with.
                    </p>
                    <p>In 2026 I was also an 8VC Engineering Fellow.</p>
                    <p>
                        Before that, I spent winter 2025 at Fuego in San
                        Francisco, which builds native mobile apps for 300+
                        Shopify brands. The thing I&apos;m proudest of there
                        was getting our core LLM pipeline from 15.4s down to
                        0.87s, about 17.7× faster, which cut token costs along
                        with it. Before Fuego I was at SAP in Toronto, where I
                        built a TypeScript worker for GPT-4o requests and
                        cleaned up 248,000 records worth of messy data.
                    </p>
                    <p>
                        Outside of work I mostly build things I&apos;d
                        actually want to use. CrimeX is a live crime map over
                        100k+ incidents in Halton Region, with LightGBM
                        forecasts for where things are likely to happen next.
                        bTagScript is a scripting language I wrote an
                        interpreter for, and it&apos;s served 17,500+ program
                        runs. I was also a Hack the North 2024 winner.
                    </p>
                </div>
            </div>
        </section>
    );
}
