export default function Navbar({ page }) {
  return (
    <header>
      <nav>
        <strong>
          <span>✳</span> Campus Desk
        </strong>
        <a aria-current={!page ? "page" : undefined} href="#">
          Dashboard
        </a>
        <a
          aria-current={page === "complaints" ? "page" : undefined}
          href="#complaints"
        >
          All complaints
        </a>
        <a className="btn" href="#submit">
          ＋ Submit complaint
        </a>
      </nav>
    </header>
  );
}
