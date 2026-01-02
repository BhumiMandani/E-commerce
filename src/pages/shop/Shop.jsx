import React, { useState } from 'react'
import "./Shop.css"
import { Category } from '../../Category'
import { dummydata } from '../../dummydata'
import { FaShopify } from "react-icons/fa6";
import Product from '../../component/Product/Product'

const Shop = () => {
     let [category, setCategory] = useState(dummydata)
      function filterProducts(category) {
        if(category==="All"){
            setCategory(dummydata)
        }else{
             const updatedata = dummydata.filter((item) => (item.category === category))
              setCategory(updatedata)
        }
       
      }
    return (
        <div className='shop'>
            <div className="heading">
                <span>Shop</span>
                <FaShopify />
            </div>
            <div className="category-section">
                {Category.map((item) => (
                    <div className="category-card" onClick={() => {
                        filterProducts(item.name)
                    }}>
                        <img src={item.image} alt={item.name} />
                        <span>{item.name}</span>
                    </div>
                ))}
            </div>
            <div className="product-section">
                {category.map((item) => (
                    <Product name={item.name} price={item.price} image={item.image} id={item.id}/>
                ))}
            </div>
        </div>
    )
}

export default Shop