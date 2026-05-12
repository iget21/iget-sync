export default function IOSProfileInstallPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-8 text-center">
            <div className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg mb-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-12 h-12 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75A4.5 4.5 0 008.625 3.825m-.75 0A4.5 4.5 0 003 8.25v7.5A4.5 4.5 0 007.5 20.25h9a4.5 4.5 0 004.5-4.5v-3.375"
                />
              </svg>
            </div>

            <h1 className="text-3xl font-bold tracking-tight mb-2">
              iGet Sync
            </h1>

            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Secure configuration profile installer for iPhone & iPad.
            </p>

            <a
              href="blockota.mobileconfig"
              className="block w-full bg-blue-500 hover:bg-blue-400 transition-all duration-200 text-white font-semibold py-4 rounded-2xl shadow-lg"
            >
              Install Profile
            </a>

            <div className="mt-8 text-left bg-black/20 rounded-2xl p-5 border border-white/5">
              <h2 className="text-sm font-semibold text-white mb-3">
                Installation Guide
              </h2>

              <ol className="space-y-2 text-sm text-slate-300 list-decimal list-inside">
                <li>Tap “Install Profile”.</li>
                <li>Open Settings on your iPhone.</li>
                <li>Tap “Profile Downloaded”.</li>
                <li>Press Install and confirm.</li>
                <li>Restart device if required.</li>
              </ol>
            </div>
          </div>

          <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-slate-400 bg-black/20">
            Compatible with iOS & iPadOS
          </div>
        </div>
      </div>
    </div>
  )
}
