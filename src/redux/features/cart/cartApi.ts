import baseApi from "@/redux/api/baseApi";

const cartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addToCart: builder.mutation({
      query: (cartInfo) => ({
        url: "/cart/add-product",
        method: "POST",
        body: cartInfo,
      }),
      invalidatesTags: ["cart"],
    }),
    removeFromCart: builder.mutation({
      query: (cartInfo) => ({
        url: "/cart/remove-product",
        method: "POST",
        body: cartInfo,
      }),
      invalidatesTags: ["cart"],
    }),
    getCart: builder.query({
      query: () => ({
        url: "/cart/my-cart",
        method: "GET",
      }),
      providesTags: [{ type: "cart" }],
    }),
  }),
});

export const {
  useAddToCartMutation,
  useRemoveFromCartMutation,
  useGetCartQuery,
} = cartApi;
