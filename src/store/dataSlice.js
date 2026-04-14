import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  product: null,
  isLoading: false,
  error: null,
  category: "",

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
    deleteProduct: (state, action) => {
      state.products = state.products.filter(
        item => item.id !== action.payload
      );
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.fulfilled, (state, action) => {
        state.products = action.payload;
        state.isLoading = false;
        state.error = null;
      }
      )
      .addCase(fetchData.pending, (state) => {
        state.error = null;
        state.isLoading = true;
      }
      )
      .addCase(fetchData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message
      }
      )
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.product = action.payload;
        state.isLoading = false;
      })
      .addCase(addProduct.fulfilled, (state,action)=>{
        state.products.push({
          ...action.payload,
          id: Date.now()
        })
      })
      .addCase(updateProduct.fulfilled, (state, action)=>{
          state.products = state.products.map(product =>
          product.id === action.payload.id
            ? { ...product, ...action.payload }
            : product
        );
      })
  },
})

// 'https://dummyjson.com/products'
export const fetchData = createAsyncThunk("table/fetchData", async (url) => {
  const response = await fetch(url);
  const data = await response.json();
  return data.products;
})

export const fetchProduct = createAsyncThunk(
  "table/fetchProduct",
  async (id) => {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await response.json();
    return data;
  }
);

export const addProduct = createAsyncThunk(
  "table/addProduct",
  async (newProduct)=>{
    const response = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct)
    });

    const data = await response.json();
    return data;
  }
)

export const updateProduct = createAsyncThunk(
  "table/updateProduct",
  async ({id, updateProduct})=>{
    const response= await fetch (`https://dummyjson.com/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updateProduct)
    })

    const data = await response.json();
    return data;
  }
)

export const dataReducer = dataSlice.reducer;
export const { setCategory, setProducts, deleteProduct } = dataSlice.actions;