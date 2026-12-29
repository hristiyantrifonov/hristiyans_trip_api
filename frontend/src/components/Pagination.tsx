interface PaginationProps {
  page: number;
  totalPages: number;
  disabled: boolean;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, disabled, onPageChange }: PaginationProps) {
  return (
    <nav className="pagination">
      <button disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)}>
        Previous
      </button>

      <span>Page {page} of {totalPages}</span>

      <button disabled={disabled || page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </button>
    </nav>
  );
}