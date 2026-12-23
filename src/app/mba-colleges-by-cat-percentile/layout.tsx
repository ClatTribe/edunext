import Navbar from "../../../components/Navbar"

export default function PercentileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-slate-300" style={{ backgroundColor: "#020205" }}>
      <Navbar />
      <div className="h-16 sm:h-[72px] lg:h-20" />
      {children}
      <div className="h-20 sm:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a0a0f]/95 p-3 backdrop-blur sm:hidden">
        <a href="#shortlist" className="block rounded-lg bg-amber-500 py-3 text-center text-sm font-bold text-black">
          Get my college list and a free call
        </a>
      </div>
    </div>
  )
}
