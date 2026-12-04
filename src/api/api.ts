import { isAxiosError } from "axios";
import { TUserData } from "../contexts/AuthContext";
import axiosClient, { authClient } from "./config/axiosClient";
import {
  TCategories,
  THome,
  TOrderHistoryResponse,
  TProductSearchParams,
  TProductSearchResponse,
  TPromoCode,
  TShop,
  TShopInner,
} from "./type";

export const frontendApi = {
  getHomePage: async (): Promise<THome | null> => {
    try {
      const response = await axiosClient.get("/home");
      return response.data.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  getCollectionPage: async (): Promise<TCategories[] | null> => {
    try {
      const response = await axiosClient.get("/get-categories");
      return response.data.data?.categories;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  searchProducts: async ({
    q,
    category_id,
    page = 1,
    per_page = 15,
  }: TProductSearchParams = {}): Promise<TProductSearchResponse> => {
    // Errors are intentionally not swallowed: the search UI needs to tell a
    // failed request apart from a genuine "no matches" (which is a 200).
    const response = await axiosClient.get("/products/search", {
      params: {
        // The API treats both params as optional, so only send what is set.
        ...(q?.trim() ? { q: q.trim() } : {}),
        ...(category_id ? { category_id } : {}),
        page,
        // The API caps per_page at 50.
        per_page: Math.min(per_page, 50),
      },
    });

    return {
      data: response.data?.data ?? [],
      meta: response.data?.meta ?? {
        current_page: 1,
        last_page: 1,
        per_page,
        total: response.data?.data?.length ?? 0,
      },
    };
  },
  getShopPage: async (): Promise<TShop[] | null> => {
    try {
      const response = await axiosClient.get("/shop");
      return response.data.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  getPromoCode: async (code: string): Promise<TPromoCode | null> => {
    try {
      const response = await axiosClient.get("/promocode-check", {
        params: { code },
      });
      return response.data.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  getPinCode: async (pincode: string): Promise<TPromoCode | null> => {
    try {
      const response = await authClient.get("/pincode-check", {
        params: { pincode },
      });
      return response.data.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  getPincodeDetails: async (pincode: string): Promise<{state: string; city: string} | null> => {
    try {
      const response = await authClient.get(
        `/pincode/${encodeURIComponent(pincode)}`,
      );
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  getShopInnerPage: async (slug: string): Promise<TShopInner | null> => {
    try {
      const response = await axiosClient.get(
        `/product-details/${encodeURIComponent(slug)}`,
      );
      return response.data.data;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },
  EnquiryForm: async (formData: object) => {
    try {
      const response = await axiosClient.post("/contact-us", formData);
      // console.log(response);
      return response;
    } catch (error) {
      console.log(error);

      return null;
    }
  },
  customerSendOTP: async (body: {
    phone_code: string;
    phone_number: string;
    cf_turnstile_response: string;
  }): Promise<{
    success: boolean;
    message: string;
    data?: {
      phone_code: string;
      phone_number: string;
      token: string;
    };
  } | null> => {
    try {
      const response = await axiosClient.post("/send-otp", body);
      return response.data;
    } catch (error) {
      console.log(error);
      if (isAxiosError(error) && error.response?.data?.message) {
        return { success: false, message: error.response.data.message };
      }
      return null;
    }
  },

  customerVerifyOTP: async (body: {
    token: string;
    otp: string;
  }): Promise<{
    success: boolean;
    message: string;
    status?: number;
    data?: {
      is_registration_needed?: boolean;
      phone_code?: string;
      phone_number?: string;
      user?: TUserData;
    };
  } | null> => {
    try {
      const response = await authClient.post("/verify-otp", body);
      return response.data;
    } catch (error) {
      console.error(error);
      if (isAxiosError(error) && error.response?.status === 429) {
        return { success: false, message: "", status: 429 };
      }
      return null;
    }
  },
  postAddress: async (body: {
    name: string;
    pincode: string;
    state: string;
    city: string;
    email: string;
    street: string;
  }): Promise<{
    status: number;
    success: boolean;
    message: string;
    data?: { user: TUserData };
  } | null> => {
    try {
      const response = await authClient.post("/customer-address", body);
      return response.data;
    } catch (error) {
      console.error("Error creating address:", error);
      return null;
    }
  },
  getCustomerAddress: async (): Promise<{} | null> => {
    try {
      const response = await authClient.get("/customer-address");
      return response.data.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  updateCustomerAddress: async (
    id: string,
    data: {
      name: string;
      street: string;
      city: string;
      state: string;
      pincode: string;
      email: string;
    },
  ): Promise<{} | null> => {
    try {
      const response = await authClient.put(
        `/customer-address/${encodeURIComponent(id)}`,
        data,
      );
      return response.data.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
  createOrder: async (body: {
    items: {
      product_id: number;

      variant_id: number;
      quantity: number;
      yadi_ingredients?: { raw_material_id: number; quantity: number }[];
      spice_level?: number;
      has_grind?: boolean;
      isCustomize?: boolean;
    }[];
    order_type: 1 | 2;
    promo_code: string;
  }): Promise<{
    id: string;
    order_id: string;
    payment_links: {
      web: string;
    };
    sdk_payload: {
      currTime: string;
      expiry: string;
      payload: {
        action: string;
        amount: string;
        clientAuthToken: string;
        clientId: string;
        currency: string;
        customerEmail: string;
        customerId: string;
        customerPhone: string;
        merchantId: string;
        orderId: string;
        returnUrl: string;
      };
      requestId: string;
      service: string;
    };
    status: string;
  } | null> => {
    try {
      const response = await authClient.post("/create-order", body, {
        timeout: 30000,
      });
      // console.log(response);
      return response.data;
    } catch (error) {
      console.error("Error creating order:", error);
      throw new Error(
        (isAxiosError(error) && error.response?.data?.message) ||
          "Failed to create order",
      );
    }
  },
  getOrderHistory: async (params?: {
    page?: number;
    per_page?: number;
  }): Promise<TOrderHistoryResponse> => {
    // Errors are intentionally not swallowed here: the orders page needs to
    // tell a 401 (session expired) apart from a network failure.
    const response = await authClient.get("/orders/history", {
      params: {
        page: params?.page ?? 1,
        per_page: params?.per_page ?? 10,
      },
    });

    return {
      data: response.data?.data ?? [],
      meta: response.data?.meta ?? {
        current_page: 1,
        last_page: 1,
        per_page: params?.per_page ?? 10,
        total: response.data?.data?.length ?? 0,
      },
    };
  },
  logout: async (): Promise<void> => {
    try {
      await authClient.post("/logout");
    } catch (error) {
      console.log(error);
    }
  },
  sessionStatus: async (): Promise<boolean> => {
    try {
      const response = await authClient.get("/status");
      return !!response.data?.authenticated;
    } catch (error) {
      console.log(error);
      return false;
    }
  },
  getOrderDetails: async (orderId: string) => {
    const response = await axiosClient.get(
      `/order-details/${encodeURIComponent(orderId)}`,
    );
    return response.data;
  },
  orderAvailabilityCheck: async (): Promise<{
    success: boolean;
    message: string;
  } | null> => {
    try {
      const response = await axiosClient.get("/delivery-acceptance-status", {
        timeout: 3000,
      });
      return response.data;
    } catch (error) {
      console.error("Error checking order availability:", error);
      return null;
    }
  },
};
