const COLUMNS: Record<string, string[]> = {
  'Customer Service': ['Contact Us', 'FAQs', 'Return Policy', 'Gift Cards', 'Accessibility'],
  'Company':          ['About Us', 'Careers', 'Press Room', 'Community Giving'],
  'Shopping':         ['Weekly Circular', 'Departments', 'Current Deals', 'Coupons'],
  'Our Stores':       ['Find a Store', 'Store Hours', 'State Locations', 'New Openings'],
};

export default function Footer() {
  return (
    <footer className="bg-[#1B2A47] text-white">
      <div className="px-8 py-12 grid grid-cols-4 gap-8">
        {Object.entries(COLUMNS).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="font-bold text-sm mb-4 uppercase tracking-wider text-white/70">{heading}</h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/55 hover:text-white text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Social + Legal */}
      <div className="border-t border-white/10 px-8 py-5 flex items-center justify-between">
        <p className="text-xs text-white/35">
          © 2025 Ocean State Job Lot · All Rights Reserved
        </p>
        <div className="flex gap-4 text-xs text-white/35">
          <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white/70 transition-colors">Terms of Use</a>
          <a href="#" className="hover:text-white/70 transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
