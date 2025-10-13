import React from 'react';
import './ShoppingList.css';

type Product = {
  id: number;
  title: string;
  isFruit: boolean;
};

type Props = {
  items: Product[];
};

const ShoppingList: React.FC<Props> = ({ items }) => {
  return (
    <>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {items.map((product) => (
          <li
            key={product.id}
            style={{
              color: product.isFruit ? 'magenta' : 'darkgreen',
              fontWeight: product.isFruit ? 'bold' : 'normal',
            }}
          >
            {product.title}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ShoppingList;