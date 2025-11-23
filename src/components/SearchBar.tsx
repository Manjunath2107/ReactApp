import React from 'react';

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export const SearchBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div style={{ marginBottom: 12 }}>
      <input
        aria-label="Search by name or email"
        placeholder="Search by name or email..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ padding: 8, width: '100%', boxSizing: 'border-box' }}
      />
    </div>
  );
};
