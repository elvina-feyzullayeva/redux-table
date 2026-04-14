import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct } from '../store/dataSlice';


const About = () => {
  const dispatch = useDispatch()
  const { product } = useSelector((state) => state.data)
  const { id } = useParams()

  useEffect(() => {
    dispatch(fetchProduct(id));
  }, [id]);
  if (!product) return <p>Loading...</p>;

  return (
    <div className='about-page'>
      {product.images && <div className="image">
        <img src={product.images[0]} alt="" />
      </div>}
      <div className="product-info">
        <h1 className="title">{product.title}</h1>
        <p><b>Category:</b> {product.category}</p>
        {product.brand && <p><b>Brand:</b> {product.brand}</p>}
        <p><b>Description:</b> {product.description}</p>
        <p><b>Price:</b> {product.price} $</p>
        <p><b>Discount Percentsge:</b> {product.discountPercentage} %</p>
        <p><b>Rating: </b>{product.rating} <i className="fa-solid fa-star"></i></p>
        <p><b>In stock:</b> {product.stock} items</p>
        <p><b>Weight:</b> {product.weight}</p>
        <p><b>Dimensions:</b> {product.dimensions?.width} x {product.dimensions?.height} x {product.dimensions?.depth}</p>
        <p><b>Warranty:</b> {product.warrantyInformation}</p>
        <p><b>Shipping:</b> {product.shippingInformation}</p>
        <p><b>Availability Status:</b> {product.availabilityStatus}</p>
        <p><b>Return Policy:</b> {product.returnPolicy}</p>
        <p><b>Minimum order quantity:</b> {product.minimumOrderQuantity}</p>
      </div>
      <h2>Reviews</h2>
      {product.reviews && <div className="reviews">
        <div className="review">
          <p className="rate"><b>Rating:</b> {product.reviews[0].rating} / 5 <i className="fa-solid fa-star"></i></p>
          <p className="comment">{product.reviews[0].comment}</p>
          <p className="date">{product.reviews[0].date}</p>
          <p className="user-name">{product.reviews[0].reviewerName}</p>
          <p className="email">{product.reviews[0].reviewerEmail}</p>
        </div>
        <div className="review">
          <p className="rate"><b>Rating:</b> {product.reviews[1].rating} / 5 <i className="fa-solid fa-star"></i></p>
          <p className="comment">{product.reviews[1].comment}</p>
          <p className="date">{product.reviews[1].date}</p>
          <p className="user-name">{product.reviews[1].reviewerName}</p>
          <p className="email">{product.reviews[1].reviewerEmail}</p>
        </div>
        <div className="review">
          <p className="rate"><b>Rating:</b> {product.reviews[2].rating} / 5 <i className="fa-solid fa-star"></i></p>
          <p className="comment">{product.reviews[2].comment}</p>
          <p className="date">{product.reviews[2].date}</p>
          <p className="user-name">{product.reviews[2].reviewerName}</p>
          <p className="email">{product.reviews[2].reviewerEmail}</p>
        </div>
      </div>}
    </div>

  )
}

export default About;