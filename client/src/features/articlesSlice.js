import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";


const loadArticles = createAsyncThunk("articles/getArticles", async() => {
    const response = await fetch("/api/articles", {
        method: "GET"
    })
    const data = await response.json()
    return data;
})
const postArticle = createAsyncThunk("articles/postArticle", async(formData) => {
    const response = await fetch("/api/articles", {
        method: "POST",
        body: formData
    })
    const data = await response.json()
    console.log(data)
    return data.result[0]
})
const loadFullArticle = createAsyncThunk("articles/loadFullArticle", async(id) => {
    const response = await fetch(`/api/articles/full/${id}`)
    const data = await response.json()
    console.log(data)
    return data;
})

const articlesSlice = createSlice({
    name: "articles",
    initialState: {
        articles: [],
        fullArticle: {}
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadArticles.fulfilled, (state, action) => {
                state.articles = action.payload;
            })
            .addCase(postArticle.fulfilled, (state, action) => {
                state.articles.push(action.payload)
            })
            .addCase(loadFullArticle.fulfilled, (state, action) => {
                state.fullArticle = action.payload;
            })
    }
})
export { loadArticles, postArticle, loadFullArticle }
export default articlesSlice.reducer;