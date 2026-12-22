export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-x-8 gap-y-2 bg-black px-5 py-8 text-base text-white md:px-10">
      <p>© {new Date().getFullYear()} Oren Segal, Brooklyn, NY</p>
      <p className="flex gap-x-6">
        <a className="link" href="https://github.com/OrenSegal">GitHub</a>
        <a className="link" href="https://linkedin.com/in/oren-segal">LinkedIn</a>
      </p>
    </footer>
  )
}
