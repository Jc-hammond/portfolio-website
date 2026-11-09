import settingsData from "@/content/settings.json";
import pageContentData from "@/content/page-content.json";

export default function Footer() {
  return (
    <footer className="py-12 px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-text-tertiary text-sm uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} {settingsData.brand.name} — {pageContentData.footer.copyrightText}
          </div>

            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-sm uppercase tracking-[0.25em]">
            <a
              href={`mailto:${settingsData.email}`}
              className="text-text-tertiary hover:text-white transition-colors"
            >
              {pageContentData.footer.links[0].name}
            </a>
            <a
              href={settingsData.social.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-white transition-colors"
            >
              {pageContentData.footer.links[1].name}
            </a>
            <a
              href={settingsData.social.communityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-white transition-colors"
            >
              {pageContentData.footer.links[2].name}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
