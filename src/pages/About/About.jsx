import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct } from '../../features/productApi';
import styles from "./About.module.css"
import { useTranslation } from "react-i18next";
import AboutSkeleton from "./AboutSkeleton";


const About = () => {
  const {t} = useTranslation()
  const dispatch = useDispatch()
  const { product } = useSelector((state) => state.data)
  const { id } = useParams()

  useEffect(() => {
    dispatch(fetchProduct(id));
  }, [id]);
  if (!product) return <AboutSkeleton/>;

  return (
    <div className={styles.aboutPage}>
      {product.images && <div className={styles.image}>
        <img src={product.images[0]} alt="" />
      </div>}
      <div className={styles.productInfo}>
        <h1 className={styles.title}>{product.title}</h1>
        <p><b>{t("category")}:</b> {product.category}</p>
        {product.brand && <p><b>{t("brand")}:</b> {product.brand}</p>}
        <p><b>{t("description")}:</b> {product.description}</p>
        <p><b>{t("price")}:</b> {product.price} $</p>
        <p><b>{t("discount")}:</b> {product.discountPercentage} %</p>
        <p><b>{t("rating")}: </b>{product.rating} <i className="fa-solid fa-star"></i></p>
        <p><b>{t("stock")}:</b> {product.stock} items</p>
        <p><b>{t("weight")}:</b> {product.weight}</p>
        <p><b>{t("dimensions")}:</b> {product.dimensions?.width} x {product.dimensions?.height} x {product.dimensions?.depth}</p>
        <p><b>{t("warrantyInformation")}:</b> {product.warrantyInformation}</p>
        <p><b>{t("shippingInformation")}:</b> {product.shippingInformation}</p>
        <p><b>{t("availabilityStatus")}:</b> {product.availabilityStatus}</p>
        <p><b>{t("returnPolicy")}:</b> {product.returnPolicy}</p>
        <p><b>{t("minimumOrderQuantity")}:</b> {product.minimumOrderQuantity}</p>
      </div>
      <h2>{t("reviews")}</h2>
      {product.reviews && <div className={styles.reviews}>
        <div className={styles.review}>
          <p className={styles.rate}><b>{t("rating")}:</b> {product.reviews[0].rating} / 5 <i className="fa-solid fa-star"></i></p>
          <p className={styles.comment}>{product.reviews[0].comment}</p>
          <p className={styles.date}>{product.reviews[0].date}</p>
          <p className={styles.userName}>{product.reviews[0].reviewerName}</p>
          <p className={styles.email}>{product.reviews[0].reviewerEmail}</p>
        </div>
        <div className={styles.review}>
          <p className={styles.rate}><b>{t("rating")}:</b> {product.reviews[1].rating} / 5 <i className="fa-solid fa-star"></i></p>
          <p className={styles.comment}>{product.reviews[1].comment}</p>
          <p className={styles.date}>{product.reviews[1].date}</p>
          <p className={styles.userName}>{product.reviews[1].reviewerName}</p>
          <p className={styles.email}>{product.reviews[1].reviewerEmail}</p>
        </div>
        <div className={styles.review}>
          <p className={styles.rate}><b>{t("rating")}:</b> {product.reviews[2].rating} / 5 <i className="fa-solid fa-star"></i></p>
          <p className={styles.comment}>{product.reviews[2].comment}</p>
          <p className={styles.date}>{product.reviews[2].date}</p>
          <p className={styles.userName}>{product.reviews[2].reviewerName}</p>
          <p className={styles.email}>{product.reviews[2].reviewerEmail}</p>
        </div>
      </div>}
    </div>

  )
}

export default About;