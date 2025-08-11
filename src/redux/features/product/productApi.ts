import baseApi from "@/redux/api/baseApi";

const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addProduct: builder.mutation({
      query: (productInfo) => ({
        url: "/products/add",
        method: "POST",
        body: productInfo,
      }),
      invalidatesTags: ["products", "product"],
    }),
    updateProduct: builder.mutation({
      query: ({ updateInfo, id }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body: updateInfo,
      }),
      invalidatesTags: ["products", "product"],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["products", "product"],
    }),
    getAllProducts: builder.query({
      query: () => ({
        url: "/products",
        method: "GET",
      }),
      providesTags: [{ type: "products" }],
    }),
    getSingleProduct: builder.query({
      query: (id) => ({
        url: `/products/${id}`,
        method: "GET",
      }),
      providesTags: [{ type: "product" }],
    }),
  }),
});

export const {
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetAllProductsQuery,
  useGetSingleProductQuery,
} = productApi;
