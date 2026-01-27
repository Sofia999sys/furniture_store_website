import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

const loadCategories = createAsyncThunk("api/services", async(req, res) => {
    const response = await fetch("/api/categories", {
        method: "GET"
    })
    const data = await response.json()
    return data;
})
const loadProducts = createAsyncThunk("/api/products", async(req, res) => {
    const response = await fetch("/api/products", {
        method: "GET"
    })
    const data = await response.json()
    return data;
})
const createCategory = createAsyncThunk("products/createCategory", async(formData, thunkAPI) => {
    const response = await fetch("/api/categories", {
        method: "POST",
        body: formData
    })
    const data = await response.json()
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    } else {
        return data.result[0]
    }
})
const createCategoryAttribute = createAsyncThunk("products/createCategoryAttribute", async({categoryName, attribute, input_type}, thunkAPI) => {
    const response = await fetch("/api/categories/attributes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({categoryName, attribute, input_type})
    })
    const data = await response.json()
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    } else {
        return data;
    }
})
const loadCategoryAttributes = createAsyncThunk("products/loadCategoryAttributes", async({category}) => {
    const response = await fetch(`/api/categories/attributes/search?q=${category}`, {
        method: "GET"
    })
    const data = await response.json()
    console.log(data)
    return data;
})
const deleteCategory = createAsyncThunk("products/deleteCategory", async(id, thunkAPI) => {
    const response = await fetch(`/api/categories/${id}`, {
        method: "DELETE"
    })
    const data = await response.json()
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    } else {
        return data.rows[0].category_id;
    }
})
const getCategoryNameById = createAsyncThunk("products/getCategoryNameById", async(id) => {
    const response = await fetch(`/api/categories/id?q=${id}`)
    const data = await response.json()
    console.log(data)
    return data;
})
const createProduct = createAsyncThunk("products/createProduct", async(formData, thunkAPI) => {
    const response = await fetch("/api/products", {
        method: "POST",
        body: formData
    })
    const data = await response.json()
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    } else {
        return data.result[0][0];
    }
})
const loadFullProductInformation = createAsyncThunk("products/loadFullProductInformation", async(id) => {
    const response = await fetch(`/api/products/product/${id}`)
    const data = await response.json()
    return data;
})
const loadProductsByCategoryId = createAsyncThunk("products/loadProductsByCategoryId", async({id, currentPage}) => {
    const response = await fetch(`/api/products/category_id?q=${id}&page=${currentPage}`)
    const data = await response.json()
    console.log(data)
    return data;
})
const loadInteriorDoors = createAsyncThunk("products/loadInteriorDoors", async() => {
    const response = await fetch('/api/products/search?q=Межкомнатные двери');
    const data = await response.json()
    return data;
})
const loadFurniture = createAsyncThunk("products/loadFurniture", async() => {
    const response = await fetch("/api/products/search?q=Кухни")
    const data = await response.json()
    return data;
})
const loadWallPanels = createAsyncThunk("products/loadWallPanels", async() => {
    const response = await fetch('/api/products/search?q=Стеновые панели')
    const data = await response.json()
    return data;
})
const loadStairs = createAsyncThunk("products/loadStairs", async() => {
    const response = await fetch("/api/products/search?q=Лестницы")
    const data = await response.json()
    return data;
})

const deleteProduct = createAsyncThunk("products/deleteProduct", async(id) => {
    const response = await fetch(`/api/products/${id}`, {
        method: "DELETE"
    })
    const data = await response.json()
    return data.rows[0].product_id;
})
const filterByPrice = createAsyncThunk("products/filterByPrice", async({minPrice, maxPrice, id, currentPage}) => {
    const response = await fetch(`/api/products/price?min_price=${minPrice}&max_price=${maxPrice}&category_id=${id}&page=${currentPage}`)
    const data = await response.json()
    return data;
})
const findBySku = createAsyncThunk("products/findBySku", async(sku) => {
    const response = await fetch(`/api/products/sku?q=${sku}`)
    const data = await response.json()
    console.log(data)
    return data;
})
const getProductInfoBySKU = createAsyncThunk("products/getProductIdBySKU", async({sku}, thunkAPI) => {
    const response = await fetch(`/api/products/get_product_info?q=${sku}`)
    const data = await response.json()
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    } else {
        return data[0];
    }
})
const addProductCharacteristics = createAsyncThunk("products/addProductCharacteristics", async({inputs, sku}) => {
    const response = await fetch("/api/products/add/characteristics", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({inputs, sku})
    });
    const data = await response.json()
    return data;
})
const addProductCharacteristicsMultipart = createAsyncThunk("products/addProductCharacteristicsMultipart", async(formData) => {
    const response = await fetch("/api/products/add/multipart", {
        method: "POST",
        body: formData
    })
    const data = await response.json()
    return data;
})
const createProductColor = createAsyncThunk("products/createProductColor", async(formData) => {
    const response = await fetch("/api/products/colors", {
        method: "POST",
        body: formData
    })
    const data = await response.json()
    return data;
})
const loadProductCovering = createAsyncThunk("products/loadProductCovering", async(id) => {
    const response = await fetch(`/api/products/colors/${id}`)
    const data = await response.json()
    return data;
})
const updateProduct = createAsyncThunk("products/updateProduct", async({id, price, description, discountedPrice, discount_start_date, discount_end_date}) => {
    const response = await fetch(`/api/products/update/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({price, description, discountedPrice, discount_start_date, discount_end_date})
    })
    const data = await response.json()
    return data[0];
})
const productSlice = createSlice({
    name: "products",
    initialState: {
        categories: [],
        products: [],
        interiorDoors: [],
        furniture: [],
        wallPanels: [],
        stairs: [],
        mainProductData: [],
        characteristics: [],
        categoryAttributes: [],
        productsByCategory: [],
        categoryName: "",
        filteredByPrice: [],
        productCharacteristics: [],
        sku: "",
        productCoverings: [],
        categoryCreationNotification: false,
        categoryDeletionSuccess: false,
        categoryDeletionError: false,
        categoryDeletionErrorNotification: "",
        productCreationSuccess: false,
        productCreationError: false,
        productInfoBySku: {},
        totalPages: null
    },
    reducers: {
        setCategoryDeletionErrorToFalse: (state) => {
            state.categoryDeletionError = false
        },
        setCategoryDeletionSuccessToFalse: (state) => {
            state.categoryDeletionSuccess = false
        },
        setCategoryCreationNotificationToFalse: (state) => {
            state.categoryCreationNotification = false;
        },
        setProductCreationToFalse: (state) => {
            state.productCreationSuccess = false;
        },
        setProductCreationErrorToFalse: (state) => {
            state.productCreationError = false
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            })
            .addCase(loadCategoryAttributes.fulfilled, (state, action) => {
                state.categoryAttributes = action.payload;
            })
            .addCase(getCategoryNameById.fulfilled, (state, action) => {
                state.categoryName = action.payload;
            })
            .addCase(loadInteriorDoors.fulfilled, (state, action) => {
                state.interiorDoors = action.payload
            })
            .addCase(loadFurniture.fulfilled, (state, action) => {
                state.furniture = action.payload
            })
            .addCase(loadWallPanels.fulfilled, (state, action) => {
                state.wallPanels = action.payload
            })
            .addCase(loadStairs.fulfilled, (state, action) => {
                state.stairs = action.payload;
            })
            .addCase(loadProducts.fulfilled, (state, action) => {
                state.products = action.payload;
            })
            .addCase(loadFullProductInformation.fulfilled, (state, action) => {
                state.mainProductData = action.payload.main;
                state.characteristics = action.payload.characteristics;
            })
            .addCase(loadProductsByCategoryId.fulfilled, (state, action) => {
                state.productsByCategory = action.payload.rows;
                state.totalPages = action.payload.totalPages
            })
            .addCase(createCategory.fulfilled, (state, action) => {
                state.categories.push(action.payload)
                state.categoryCreationNotification = true;
            })
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.categories = state.categories.filter((category) => category.category_id !== action.payload)
                state.categoryDeletionSuccess = true
            })
            .addCase(deleteCategory.rejected, (state) => {
                state.categoryDeletionError = true;
                state.categoryDeletionErrorNotification = "Невозможно удалить категорию"
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.products.unshift(action.payload)
                state.productCreationSuccess = true;
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.productCreationError = true;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter((product) => product.product_id !== action.payload)
            })
            .addCase(filterByPrice.fulfilled, (state, action) => {
                state.filteredByPrice = action.payload.rows;
                state.totalPages = action.payload.totalPages
            })
            .addCase(findBySku.fulfilled, (state, action) => {
                state.productCharacteristics = action.payload;
            })
            .addCase(loadProductCovering.fulfilled, (state, action) => {
                state.productCoverings = action.payload;
            })
            .addCase(getProductInfoBySKU.fulfilled, (state, action) => {
                state.productInfoBySku = action.payload;
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.products = state.products.map((product) => product.product_id == action.payload.product_id ? action.payload : product)
            })
    }
})
export const { setCategoryDeletionErrorToFalse, setCategoryDeletionSuccessToFalse, setCategoryCreationNotificationToFalse, setProductCreationToFalse, setProductCreationErrorToFalse } = productSlice.actions;
export { createCategory, createCategoryAttribute, deleteCategory, getCategoryNameById, loadCategories, loadProducts, loadFullProductInformation, loadProductsByCategoryId, createProduct, deleteProduct, loadInteriorDoors, loadFurniture, loadWallPanels, loadStairs, loadCategoryAttributes,filterByPrice, findBySku, addProductCharacteristics, addProductCharacteristicsMultipart, createProductColor, loadProductCovering, getProductInfoBySKU, updateProduct }
export default productSlice.reducer;