

import Card  from './Card';
import { useEffect, useState } from 'react';

function ProductList() {
    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)

    useEffect(() => {

        const fetchData = async () => {
            try {
                const response = await fetch('https://api.escuelajs.co/api/v1/products');
                const data = await response.json();
                setProduct(data);
            }
            catch (error) {
                setError(error.message)
            }
            finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [])

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error...{error}</p>

    return (
        <>
        <h2>List of Products:</h2>
        {product.map((item)=>(
            <Card key={item.id} item={item}/>
        ))}
        </>
    )
}

export default ProductList;



import ProductList from './components/ProductList'

function App(){

  

  return(
    <>
    <div>
      <h1>Shopping Website</h1>
    </div>
    
    <ProductList />
    </>
  )
}

export default App;