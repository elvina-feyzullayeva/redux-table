import { TextField, Button, Box, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, updateProduct, fetchProduct } from '../../features/productApi';
import styles from './AddProduct.module.css';
import CircularProgress from "@mui/material/CircularProgress";

import * as yup from "yup";
import { useTranslation } from "react-i18next";
import AddProductSkeleton from "./AddProductSkeleton";

const AddProduct = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch()
  const { id } = useParams()
  const { product, isLoading, productLoading } = useSelector((state) => state.data)
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [imageInput, setImageInput] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    brand: "",
    category: "",
    price: "",
    discountPercentage: "",
    stock: "",
    weight: "",
    warrantyInformation: "",
    shippingInformation: "",
    availabilityStatus: "",
    returnPolicy: "",
    minimumOrderQuantity: "",
    images: []
  });


  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(data => ({
      ...data,
      [name]: value
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };


  useEffect(() => {
    if (id) {
      dispatch(fetchProduct(id))
    }
  }, [id, dispatch])

  useEffect(() => {
    if (product && id) {
      setFormData({
        title: product.title || "",
        description: product.description || "",
        brand: product.brand || "",
        category: product.category || "",
        price: product.price || "",
        discountPercentage: product.discountPercentage || "",
        stock: product.stock || "",
        weight: product.weight || "",
        warrantyInformation: product.warrantyInformation || "",
        shippingInformation: product.shippingInformation || "",
        availabilityStatus: product.availabilityStatus || "",
        returnPolicy: product.returnPolicy || "",
        minimumOrderQuantity: product.minimumOrderQuantity || "",
        images: product.images || [],
      });
    }
  }, [product, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await validationSchema.validate(formData, { abortEarly: false });
      setErrors({});

      if (!id) {
        await dispatch(addProduct(formData)).unwrap();
      } else {
        await dispatch(updateProduct({ id, updateProduct: formData })).unwrap()
      };
      navigate("/");
    }
    catch (err) {
      if (err.inner) {
        const newErrors = {};
        err.inner.forEach((error) => {
          newErrors[error.path] = error.message;
        });
        setErrors(newErrors);
      } else {
        console.error(err);
      }
    }
  };
  const handleAddImage = () => {
    if (!imageInput) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, imageInput]
    }));

    setImageInput("");
  };

  const validationSchema = yup.object({
    title: yup.string().required(t("productName")),
    description: yup.string().required(t("descriptionIsRequired")),
    brand: yup.string().required(t("brandIsRequired")),
    category: yup.string().required(t("categoryIsRequired")),

    price: yup
      .number()
      .typeError(t("number"))
      .required(t("priceIsRequired"))
      .positive(t("positive")),

    discountPercentage: yup
      .number()
      .typeError(t("number"))
      .min(0, "Min 0")
      .max(100, "Max 100"),

    stock: yup
      .number()
      .typeError(t("number"))
      .required(t("stockIsRequired")),

    minimumOrderQuantity: yup
      .number()
      .typeError(t("number")),

    availabilityStatus: yup.string().required(t("required")),
    shippingInformation: yup.string().required(t("required")),
    weight: yup
      .number()
      .typeError(t("number"))
      .required(t("required"))
      .positive(t("positive")),
    warrantyInformation: yup.string().required(t("required")),
    returnPolicy: yup.string().required(t("required"))



  });

  const categories = [
    {
      value: 'beauty',
      label: t('beauty'),
    },
    {
      value: 'fragrances',
      label: t('fragrances'),
    },
    {
      value: 'furniture',
      label: t('furniture'),
    },
    {
      value: 'groceries',
      label: t('groceries'),
    },
  ];
  const availability = [
    {
      value: 'In Stock',
      label: t('In stock'),
    },
    {
      value: 'Low Stock',
      label: t('Low Stock'),
    },
  ]
  if (id && productLoading) {
    return <AddProductSkeleton />;
  }
  return (
    <div className={styles.addProductPage}>
      <div className={styles.header}>
        <h1>{id ? t("editProduct") : t("addNewProduct")}</h1>
        <Button variant="contained" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? (<CircularProgress size={24} color="inherit" />) : t("save")}
        </Button>
      </div>
      <div className={styles.formPage}>
        <Box
          component="form"
          sx={{ '& .MuiTextField-root': { m: 1, width: '100ch' } }}
          noValidate
          autoComplete="off">
          <h3>{t("basicInfo")}:</h3>
          <TextField className={styles.textField} name="title" label={t("product")} value={formData.title} onChange={handleChange} error={!!errors.title}
            helperText={errors.title} />
          <TextField
            name="description"
            label={t("description")}
            multiline
            rows={4}
            value={formData.description}
            onChange={handleChange}
            error={!!errors.description}
            helperText={errors.description}
          />
          <TextField className={styles.textField} name="brand" label={t("brand")} value={formData.brand} onChange={handleChange} error={!!errors.brand} helperText={errors.brand} />
          <TextField
            id="outlined-select-category"
            select
            name="category"
            label={t("select")}
            error={!!errors.category}
            helperText={errors.category}
            value={formData.category} onChange={handleChange}
          >
            {categories.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box
          component="form"
          sx={{ '& .MuiTextField-root': { m: 1, width: '50ch' } }}
          noValidate
          autoComplete="off">
          <h3>{t("pricing")}:</h3>
          <TextField className={styles.textField} name="price" label={t("price")} value={formData.price} onChange={handleChange} error={!!errors.price} helperText={errors.price} />
          <TextField className={styles.textField} name="discountPercentage" label={t("discount")} value={formData.discountPercentage} onChange={handleChange} error={!!errors.discountPercentage} helperText={errors.discountPercentage} />
        </Box>
        <Box
          component="form"
          sx={{ '& .MuiTextField-root': { m: 1, width: '100ch' } }}
          noValidate
          autoComplete="off">
          <h3>{t("inventory")}:</h3>
          <TextField className={styles.textField} name="stock" label={t("stockQuantity")} value={formData.stock} onChange={handleChange} error={!!errors.stock} helperText={errors.stock} />
          <TextField className={styles.textField} name="minimumOrderQuantity" label={t("minimumOrderQuantity")} value={formData.minimumOrderQuantity} onChange={handleChange} error={!!errors.minimumOrderQuantity} helperText={errors.minimumOrderQuantity} />
          <TextField
            id="outlined-select-availability"
            select
            label={t("availabilityStatus")}
            name="availabilityStatus"
            error={!!errors.availabilityStatus}
            helperText={errors.availabilityStatus}
            value={formData.availabilityStatus} onChange={handleChange}
          >
            {availability.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box
          component="form"
          sx={{ '& .MuiTextField-root': { m: 1, width: '50ch' } }}
          noValidate
          autoComplete="off">
          <h3>{t("productDetails")}:</h3>
          <TextField className={styles.textField} name="weight" label={t("weight")} value={formData.weight} onChange={handleChange} error={!!errors.weight} helperText={errors.weight} />
        </Box>
        <Box
          component="form"
          sx={{ '& .MuiTextField-root': { m: 1, width: '50ch' } }}
          noValidate
          autoComplete="off">
          <h3>{t("shipping")}:</h3>
          <TextField className={styles.textField} name="shippingInformation" label={t("shippingInformation")} value={formData.shippingInformation} onChange={handleChange} error={!!errors.shippingInformation} helperText={errors.shippingInformation} />
          <TextField className={styles.textField} name="warrantyInformation" label={t("warrantyInformation")} value={formData.warrantyInformation} onChange={handleChange} error={!!errors.warrantyInformation} helperText={errors.warrantyInformation} />
          <TextField className={styles.textField} name="returnPolicy" label={t("returnPolicy")} value={formData.returnPolicy} onChange={handleChange} error={!!errors.returnPolicy} helperText={errors.returnPolicy} />
        </Box>
        <Box
          component="form"
          sx={{ '& .MuiTextField-root': { m: 1, width: '50ch' } }}
          noValidate
          autoComplete="off">
          <h3>{t("imagesLink")}:</h3>
          <TextField
            label={t("imageURL")}
            name="imageInput"
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
          />
          <Button variant="contained" onClick={handleAddImage} sx={{ margin: "10px", padding: "14px 20px" }}>{t("addImage")}</Button>
        </Box>
      </div>
    </div>
  );
}



export default AddProduct;