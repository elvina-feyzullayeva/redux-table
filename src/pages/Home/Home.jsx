import { useEffect, useState } from 'react'
import DenseTable from '../../components/Table'
import { setPage } from '../../features/productSlice'
import { fetchData, fetchProductsByCategory } from '../../features/productApi'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button} from '@mui/material'
import apiUrl from '../../config/api'
import styles from './Home.module.css'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation();
  const { products, error } = useSelector((state) => state.data)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [search, setSearch] = useState("");

  useEffect(() => {
  const timer = setTimeout(() => {
    if (!search) {
      dispatch(fetchData(`${apiUrl}/products`));
      return;
    }
    if (search.length > 3 ) {
      dispatch(setPage(0))
      dispatch(fetchProductsByCategory(search))
    }
  }, 400);

  return () => clearTimeout(timer);
}, [search]);
  return (
    <>
      {error && <div>Error : {error}</div>}
      <div className={styles.page}>
        <div className={styles.buttons}>
          <input type="text" placeholder={t("search")} onChange={(e) => setSearch(e.target.value)} />
          <Button variant="contained" onClick={() => navigate('/product/')}>
            {t("addProduct")}
          </Button>
        </div>
        {products && <DenseTable />}
      </div>
    </>
  );
}
