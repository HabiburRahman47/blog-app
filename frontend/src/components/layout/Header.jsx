import { Link } from "react-router"

function Header() {
    return (
        <header className="border-b border-border">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
                {/* Website identity */}
                <Link
                  to="/"
                  className="text-lg font-bold text-heading"
                >
                    My Blog
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-6">git 
                    <Link
                      to="/"
                      className="text-sm text-muted hover:text-accent"
                    >
                        Home
                    </Link>

                    <Link
                      to="/categories"
                      className="text-sm text-muted hover:text-accent"
                    >
                        Categories
                    </Link>

                    <Link
                      to="/about"
                      className="text-sm text-muted hover:text-accent"
                    >
                        About
                    </Link>
                </nav>

            </div>
        </header>
    )
}

export default Header