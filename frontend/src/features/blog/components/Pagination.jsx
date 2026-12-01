function Pagination({ currentPage, totalPages, onPageChange }) {

    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className="mt-10 flex items-center justify-between">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="border border-border rounded-lg px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
                Previous
            </button>

            <span className="text-sm text-muted">
                Page {currentPage} of {totalPages}
            </span>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
                Next
            </button>
        </div>
    )
}

export default Pagination