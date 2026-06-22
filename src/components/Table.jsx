import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { CircularProgress, Skeleton, TablePagination } from '@mui/material';
import { useSelector, useDispatch } from "react-redux";
import { deleteProduct, fetchData, fetchProductsByCategory } from "../features/productApi";
import apiUrl from '../config/api';
import { useTranslation } from 'react-i18next';
import { setPage } from '../features/productSlice';
import TableSkeleton from './TableSkeleton';



export default function DenseTable() {
  const navigate = useNavigate()
  const { products, category, deletingId, page, isLoading } = useSelector((state) => state.data);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const dispatch = useDispatch();

  const { t } = useTranslation();

  const handleChange = (event, newPage) => {
    dispatch(setPage(newPage))
  }

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    dispatch(setPage(0))
  }
  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
  };

  useEffect(() => {
    if (category) {
      dispatch(fetchProductsByCategory(category));
    } else {
      dispatch(fetchData(`${apiUrl}/products`))
    }
  }, [category]);
  if (isLoading) {
    return (
      <>
        <TableSkeleton rows={5} />
        <Skeleton height={40} style={{ marginTop: 10 }} />
      </>
    );
  }
  return (
    <TableContainer component={Paper}>

      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow sx={{ backgroundColor: '#e0e0e0' }}>
            <TableCell sx={{ color: '#1976d2', fontSize: '18px' }}>{t("image")}</TableCell>
            <TableCell sx={{ color: '#1976d2', fontSize: '18px' }}>{t("title")}</TableCell>
            <TableCell sx={{ color: '#1976d2', fontSize: '18px' }}>{t("category")}</TableCell>
            <TableCell sx={{ color: '#1976d2', fontSize: '18px' }}>{t("stock")}</TableCell>
            <TableCell sx={{ color: '#1976d2', fontSize: '18px' }}>{t("price")}</TableCell>
            <TableCell sx={{ color: '#1976d2', fontSize: '18px' }}>{t("actions")}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item) => (
            <TableRow
              key={item.id}
              sx={{
                '&:nth-of-type(even)': {
                  backgroundColor: '#f9f9f9',
                },
                '&:hover': {
                  backgroundColor: '#e0e0e0',
                },
              }}
            >
              {item.images ? <TableCell component="th" scope="row">
                <div className="product-image">
                  <img src={item.images[0]} alt="" />
                </div>
              </TableCell> : <Skeleton variant="rectangular" width={80} height={80} />}
              <TableCell sx={{ '&:hover': { cursor: 'pointer' } }}>{item.title}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>{item.stock}</TableCell>
              <TableCell>{item.price} $</TableCell>
              <TableCell>
                <Stack direction="row" spacing={2}>
                  <Button variant="contained" onClick={() => navigate(`/about/${item.id}`)}>
                    {t("view")}
                  </Button>
                  <Button variant="outlined" startIcon={<EditIcon />} onClick={() => navigate(`/product/${item.id}`)}>
                    {t("edit")}
                  </Button>
                  <Button variant="outlined" startIcon={<DeleteIcon />} onClick={() => handleDelete(item.id)} disabled={deletingId === item.id}>
                    {deletingId === item.id ? (<CircularProgress size={24} color="inherit" />) : t("delete")}
                  </Button>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {products.length <= 5 ?
        <></> :
        <TablePagination
          component="div"
          count={products.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChange}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 15]}
        />
      }
    </TableContainer>
  );
};

