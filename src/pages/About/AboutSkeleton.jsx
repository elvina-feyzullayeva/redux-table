import { Skeleton} from "@mui/material";
import styles from "./About.module.css";

export default function AboutSkeleton() {
  return (
    <div className={styles.aboutPage}>
      
      {/* Image */}
      <div className={styles.image}>
        <Skeleton variant="rectangular" width={300} height={300} />
      </div>

      {/* Info */}
      <div className={styles.productInfo}>
        <Skeleton variant="text" height={40} width="60%" />

        {[...Array(10)].map((_, i) => (
          <Skeleton key={i} variant="text" height={25} width="80%" />
        ))}
      </div>

      {/* Reviews title */}
      <Skeleton variant="text" height={30} width={150} sx={{ mt: 2 }} />

      {/* Reviews */}
      <div className={styles.reviews}>
        {[...Array(3)].map((_, i) => (
          <div key={i} className={styles.review}>
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="text" width="90%" />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="50%" />
            <Skeleton variant="text" width="70%" />
          </div>
        ))}
      </div>
    </div>
  );
}