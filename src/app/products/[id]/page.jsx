// import React from 'react';

// export default async function Page({params}) {
//     const {id} = await params;
//     return (
//         <div>
//             Product details  : {id}
//         </div>
//     );
// }



// pages/products/[id].js
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if (id) {
      fetch(`/AllCard.json`)
        .then((res) => res.json())
        .then((data) => {
          const selectedProduct = data.find((item) => item.id === parseInt(id));
          setProduct(selectedProduct);
        });
    }
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative w-full h-72 mb-6">
          <img
            src={product.image}
            alt={product.title}
            className="object-cover w-full h-full rounded-lg"
          />
        </div>
        <h1 className="text-4xl font-bold">{product.title}</h1>
        <p className="text-lg text-gray-600 mt-4">{product.description}</p>
        <p className="text-xl font-semibold text-blue-600 mt-4">{product.price}</p>
      </div>
    </div>
  );
};

export default ProductDetails;
