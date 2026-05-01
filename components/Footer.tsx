import { footerColumns, socialLinks } from "@/lib/data/footer";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      <div className="max-w-[1200px] mx-auto px-10 pt-16 pb-8">
        <div className="flex flex-col md:flex-row gap-12 mb-12">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center gap-2 text-white no-underline text-[15px] font-bold tracking-[-0.3px]">
              <div className="w-[26px] h-[26px] bg-white rounded-md flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
                  <path d="M4 20L12 4L20 20H4Z" fill="#111" stroke="none" />
                  <path d="M8 20L12 12L16 20H8Z" fill="white" stroke="none" />
                </svg>
              </div>
              Magnific
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-1">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[13px] font-semibold text-white/50 uppercase tracking-wider mb-4">
                  {col.title}
                </h4>
                <ul className="list-none space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-[14px] text-white/60 hover:text-white no-underline transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 px-10">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[13px] text-white/40">
            © 2025 Magnific (Freepik Company, S.L.U.) · Privacy · Terms · Cookies
          </div>
          <div className="flex gap-5">
            {socialLinks.map((link) => (
              <a key={link} href="#" className="text-[13px] text-white/40 hover:text-white no-underline transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
