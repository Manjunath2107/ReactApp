import React from 'react';

type Props = {
  page: number;
  pageSize: number;
  total: number;
  setPage: (p: number) => void;
};

export const Pagination: React.FC<Props> = ({ page, pageSize, total, setPage }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const prev = () => setPage(Math.max(1, page - 1));
  const next = () => setPage(Math.min(totalPages, page + 1));

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
      <button onClick={prev} disabled={page === 1}>
        Prev
      </button>
      <div>
        Page {page} of {totalPages}
      </div>
      <button onClick={next} disabled={page === totalPages}>
        Next
      </button>
    </div>
  );
};
