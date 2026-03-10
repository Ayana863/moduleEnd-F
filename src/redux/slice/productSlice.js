import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'products',
  initialState: { productList: [], productDetail: {} },
  reducers: {
    setProducts: (state, action) => { state.productList = action.payload; },
    setProductDetail: (state, action) => { state.productDetail = action.payload; },
  },
})

export const { setProducts, setProductDetail } = productSlice.actions
export default productSlice.reducer