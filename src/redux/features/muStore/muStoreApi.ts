import baseApi from "@/redux/api/baseApi";

const muStoreApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createStore: builder.mutation({
      query: (storeInfo) => ({
        url: "/stores/create",
        method: "POST",
        body: storeInfo,
      }),
      invalidatesTags: ["stores", "store", "myStore"],
    }),
    updateStore: builder.mutation({
      query: ({ updateInfo, id }) => ({
        url: `/stores/${id}`,
        method: "PUT",
        body: updateInfo,
      }),
      invalidatesTags: ["stores", "store", "myStore"],
    }),
    getAllStores: builder.query({
      query: () => ({
        url: "/stores",
        method: "GET",
      }),
      providesTags: [{ type: "stores" }],
    }),
    getSingleStore: builder.query({
      query: (id) => ({
        url: `/stores/${id}`,
        method: "GET",
      }),
      providesTags: [{ type: "store" }],
    }),
    getMyStore: builder.query({
      query: () => ({
        url: "/stores/my-store",
        method: "GET",
      }),
      providesTags: [{ type: "myStore" }],
    }),
  }),
});

export const {
  useCreateStoreMutation,
  useUpdateStoreMutation,
  useGetAllStoresQuery,
  useGetSingleStoreQuery,
  useGetMyStoreQuery,
} = muStoreApi;
