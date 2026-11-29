function Footer() {
    return (
        <footer className="border-t border-border">
            <div className="mx-auto max-w-3xl px-6 py-6">
                <p className="text-sm text-muted">
                   © {new Date().getFullYear()} My Blog. All rights reserved developed by Habib.
                </p>
            </div>
        </footer>
    )

}

export default Footer