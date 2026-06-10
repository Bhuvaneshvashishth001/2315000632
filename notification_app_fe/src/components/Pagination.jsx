function Pagination({ page, onPrevious, onNext, hasPrevious, hasNext }) {
  return (
    <div className="pagination">
      <button type="button" onClick={onPrevious} disabled={!hasPrevious}>
        Prev
      </button>
      <span>Page {page}</span>
      <button type="button" onClick={onNext} disabled={!hasNext}>
        Next
      </button>
    </div>
  );
}

export default Pagination;
