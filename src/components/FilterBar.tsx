import React from 'react';
import { Category } from '../types/Product';

const categories: (Category | 'Tất cả')[] = [
  'Tất cả',
  'Điện tử',
  'Quần áo',
  'Đồ ăn',
  'Sách',
  'Khác'
];

interface Props {
  category: string;
  onCategory: (c: string) => void;
  minPrice: number | '';
  maxPrice: number | '';
  onMin: (v: number | '') => void;
  onMax: (v: number | '') => void;
}

export default function FilterBar({
  category,
  onCategory,
  minPrice,
  maxPrice,
  onMin,
  onMax
}: Props) {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
      <select value={category} onChange={(e) => onCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Min giá"
        value={minPrice}
        onChange={(e) => onMin(e.target.value === '' ? '' : Number(e.target.value))}
      />

      <input
        type="number"
        placeholder="Max giá"
        value={maxPrice}
        onChange={(e) => onMax(e.target.value === '' ? '' : Number(e.target.value))}
      />

      <button
        onClick={() => {
          onCategory('Tất cả');
          onMin('');
          onMax('');
        }}
      >
        Reset
      </button>
    </div>
  );
}

