export default function About() {
  return (
    <section id="about" aria-label="About Ashley" className="grid items-center gap-6 py-5 sm:grid-cols-[10rem_1fr]">
      <img src="/assets/Me2.jpeg" loading="lazy" alt="Ashley Van Rooyen" className="aspect-[4/5] w-32 rounded-lg object-cover sm:w-full" />
      <div className="max-w-prose space-y-3 leading-7">
        <p>I’m Ashley, an ICT graduate based in Kimberley. I’m currently an ICT intern at the Department of Education.</p>
        <p className="text-muted-foreground">My passion for cybersecurity makes me curious about where data goes and who can access it. For my student card project, that meant tracing a tap from the NFC reader to the database and then to the admin dashboard.</p>
        <h3 className="font-semibold">Sol Plaatje University</h3>
        <p className="text-sm text-cyan-100">Information and Communication Technology · Jan 2022 – Mar 2026</p>
      </div>
    </section>
  );
}
