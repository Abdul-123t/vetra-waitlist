export function Footer({ onJoinWaitlist }: { onJoinWaitlist?: () => void }) {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-2">
          <a href="#" className="flex items-center gap-2 mb-6" aria-label="Veyra Home">
            <img src="/logo.svg" alt="Veyra Logo" width="24" height="24" className="invert" />
            <span className="font-semibold text-xl tracking-tight text-white">veyra</span>
          </a>
          <p className="text-xl text-white font-medium mb-2">Your next project could start with the right person.</p>
          <p className="text-zinc-500 max-w-sm mb-8">Build together.</p>
          <button
            onClick={onJoinWaitlist}
            className="px-6 py-3 rounded-xl bg-white text-zinc-900 font-medium hover:bg-zinc-100 transition-colors inline-block"
          >
            Join Veyra Early Access
          </button>
        </div>

        <div>
          <h4 className="text-white font-medium mb-6">Product</h4>
          <ul className="space-y-4">
            <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
            <li><a href="#for-builders" className="hover:text-white transition-colors">For Builders</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Early Access</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-6">Legal & Social</h4>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            <li>
              <a href="https://www.instagram.com/verya.hq" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2 group">
                Instagram
                <span className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">@verya.hq</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-600 text-sm">© {new Date().getFullYear()} Veyra. All rights reserved.</p>
      </div>
    </footer>
  );
}
