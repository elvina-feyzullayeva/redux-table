import { createAsyncThunk } from "@reduxjs/toolkit";
import apiUrl from "../config/api";
export const fetchData = createAsyncThunk("table/fetchData", async (url) => {
  const response = await fetch(url);
  const data = await response.json();
  return data.products;
})

export const fetchProduct = createAsyncThunk(
  "table/fetchProduct",
  async (id, { signal, rejectWithValue }) => {
    try {
      const response = await fetch(`${apiUrl}/products/${id}`, { signal });
      if (!response.ok) throw new Error("Error")
      const data = await response.json();
      return data;
    } catch (err){
      if (err.name=== "AbortError"){
        console.log("Request aborted")
      }
      return rejectWithValue(err.message)
    }
  }
);

export const addProduct = createAsyncThunk(
  "table/addProduct",
  async (newProduct) => {
    const response = await fetch(`${apiUrl}/products/add`, {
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
  async ({ id, updateProduct }) => {
    const response = await fetch(`${apiUrl}/products/${id}`, {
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
export const fetchProductsByCategory = createAsyncThunk(
  "table/fetchProductsByCategory",
  async (category) => {
    const response = await fetch(`${apiUrl}/products/category/${category}`);
    const data = await response.json();
    return data.products;
  }
)

export const deleteProduct = createAsyncThunk(
  "table/deleteProduct",
  async (id) => {
    await fetch(`${apiUrl}/products/${id}`, {
      method: "DELETE",
    })
    return id;
  }
)