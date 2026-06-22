import { createSlice } from "@reduxjs/toolkit";
import { fetchData, fetchProduct, addProduct, updateProduct, fetchProductsByCategory, deleteProduct } from "./productApi"

const initialState = {
  products: [],
  product: null,
  isLoading: false,
  error: null,
  deletngId: null,
  category: "",
  page: 0,
  productLoading: false,
}

const dataSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setPage: (state, action)=>{
      state.page = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.fulfilled, (state, action) => {
        state.products = action.payload;
        state.productLoading= false;
        state.isLoading = false;
        state.error = null;
      }
      )
      .addCase(fetchData.pending, (state) => {
        state.error = null;
        state.isLoading = true;
        state.productLoading= true;
      }
      )
      .addCase(fetchData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message
      }
      )
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.product = action.payload;
        state.productLoading= false;
        state.isLoading = false;
      })
      .addCase(fetchProduct.pending, (state, action) => {
        state.product=null;
        state.productLoading= true;
        state.isLoading = true;
      })
      
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
        state.isLoading = false;
        state.error = null;
      })
      .addCase(addProduct.pending, (state, action) => {
        state.product= null;
        state.error = null;
        state.isLoading = true;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.products = state.products.map(product =>
          product.id === action.payload.id
            ? { ...product, ...action.payload }
            : product
        );
        state.isLoading = false;
        state.error = null;
      })
      .addCase(updateProduct.pending, (state, action) => {
        state.error = null;
        state.isLoading = true;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(product =>
          product.id !== action.payload
        );
        state.deletingId = null;
        state.error = null;
      })
      .addCase(deleteProduct.pending, (state, action) => {
        state.error = null;
        state.deletingId = action.meta.arg;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.products = action.payload;
        state.isLoading = false;
        state.error = null;
      }
      )
      .addCase(fetchProductsByCategory.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
      }
      )
  },
})

export const dataReducer = dataSlice.reducer;
export const { setCategory, setProducts, setPage } = dataSlice.actions;