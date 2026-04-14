import { useEffect, useRef } from 'react'
import DenseTable from '../components/Table'
import { fetchData, setCategory } from '../store/dataSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'

export default function Home() {
  const { products, error } = useSelector((state) => state.data)
  const dispatch = useDispatch()
  const fetchPromise = useRef()
  const navigate = useNavigate()



  useEffect(() => {
    fetchPromise.current = dispatch(fetchData('https://dummyjson.com/products'))
  }, [])

  return (
    <>
      {error && <div>Error : {error}</div>}
      <div className="page">
        <div className="buttons">
          <input type="text" placeholder="Search by category..." onChange={(e) => dispatch(setCategory(e.target.value))} />
          <Button variant="contained"  onClick={()=>navigate('/product/')}>
            + Add product
          </Button>
        </div>
        {products && <DenseTable />}
      </div>
    </>
  );
}
