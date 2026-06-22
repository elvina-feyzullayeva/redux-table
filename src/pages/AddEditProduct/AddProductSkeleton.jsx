import { Skeleton, Box } from "@mui/material";
import styles from "./AddProduct.module.css";

export default function AddProductSkeleton() {
  return (
    <div className={styles.addProductPage}>

      {/* Header */}
      <div className={styles.header}>
        <Skeleton variant="text" width={200} height={40} />
        <Skeleton variant="rectangular" width={120} height={40} />
      </div>

      <div className={styles.formPage}>

        {/* Basic Info */}
        <Box>
          <Skeleton variant="text" width={150} height={30} />

          {[...Array(4)].map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              height={55}
              sx={{ my: 1, borderRadius: 1 }}
            />
          ))}
        </Box>

        {/* Pricing */}
        <Box sx={{ mt: 3 }}>
          <Skeleton variant="text" width={120} height={30} />

          {[...Array(2)].map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              height={55}
              sx={{ my: 1, borderRadius: 1 }}
            />
          ))}
        </Box>

  

      </div>
    </div>
  );
}