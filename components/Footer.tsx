export default function Footer() {
  return (
    <footer className="py-12 px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-text-tertiary text-sm">
            © {new Date().getFullYear()} Connor Hammond. All rights reserved.
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a
              href="mailto:connor@hmndstudios.com"
              className="text-text-tertiary hover:text-text-primary transition-colors"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/connor-hammond-ios/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.skool.com/app-launch-club"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-text-primary transition-colors"
            >
              Community
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
