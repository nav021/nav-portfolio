export default function Footer() {
  return (
    <footer className="m-6">
      <div className="liquid-panel">
        <div className="liquid-panel-inner px-5 py-4 text-center text-xs text-slate-200/75">
          © {new Date().getFullYear()} Nav — Built with Next.js + Sanity
        </div>
      </div>
    </footer>
  );
}
