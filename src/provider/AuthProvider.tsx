"use client";
import { useQueryClient } from "@tanstack/react-query";
import { type ReactNode, useEffect, useState } from "react";

import { frontendApi } from "../api/api";
import { AuthContext, TempUserData, TUserData } from "../contexts/AuthContext";

const USER_KEY = "skm_user";
const LEGACY_KEYS = [
  "shree_kakaji_masale_auth_token",
  "shree_kakaji_masale_user",
];

const getUser = (): TUserData | null => {
  try {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const setUser = (user: TUserData): void => {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // Handle storage error silently
  }
};

const removeUser = (): void => {
  try {
    localStorage.removeItem(USER_KEY);
  } catch {
    // Handle storage error silently
  }
};

const removeLegacyAuthData = (): void => {
  try {
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Handle storage error silently
  }
};

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [user, setUserState] = useState<TUserData | null>(null);
  const [hasSession, setHasSession] = useState<boolean>(false);
  const [isAuthReady, setIsAuthReady] = useState<boolean>(false);
  const [tempData, setTempDataState] = useState<TempUserData | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    let cancelled = false;

    removeLegacyAuthData();
    const storedUser = getUser();
    if (storedUser) {
      setUserState(storedUser);
    }
    setHasSession(!!storedUser);
    setIsAuthReady(true);

    frontendApi.sessionStatus().then((authenticated) => {
      if (cancelled) return;
      if (authenticated) {
        setHasSession(true);
      } else {
        setHasSession(false);
        setUserState(null);
        removeUser();
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handleSessionExpired = () => {
      setHasSession(false);
      setUserState(null);
      setTempDataState(null);
      removeUser();
    };

    window.addEventListener("skm:session-expired", handleSessionExpired);
    return () =>
      window.removeEventListener("skm:session-expired", handleSessionExpired);
  }, []);

  const openModal = () => {
    setTempDataState(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTempDataState(null);
  };

  const saveUser = (newUser: TUserData) => {
    setUserState(newUser);
    setUser(newUser);
  };

  const login = async ({
    phone_code,
    phone_number,
    cf_turnstile_response,
  }: {
    phone_code: string;
    phone_number: string;
    cf_turnstile_response: string;
  }): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await frontendApi.customerSendOTP({
        phone_code,
        phone_number,
        cf_turnstile_response,
      });
      if (!(response?.success && response.data?.token)) {
        return {
          success: false,
          message: response?.message || "Failed to send OTP",
        };
      }

      setTempDataState({
        phone_code,
        phone_number,
        temp_token: response.data.token,
      });

      return {
        success: true,
        message: response.message || "OTP sent successfully",
      };
    } catch {
      return { success: false, message: "Network error" };
    }
  };

  const verifyOTP = async (
    otp: string
  ): Promise<{ success: boolean; message: string; user?: TUserData }> => {
    try {
      const currentTempToken = tempData?.temp_token;
      if (!currentTempToken) {
        return {
          success: false,
          message: "No active session. Please request OTP again.",
        };
      }

      const response = await frontendApi.customerVerifyOTP({
        token: currentTempToken,
        otp,
      });

      if (response?.status === 429) {
        return {
          success: false,
          message: "Too many attempts. Please wait a minute and try again.",
        };
      }

      if (!(response?.success && response.data)) {
        return { success: false, message: response?.message || "Invalid OTP" };
      }

      if (!(await frontendApi.sessionStatus())) {
        return {
          success: false,
          message: "Could not start your session. Please try again.",
        };
      }

      setHasSession(true);

      if (response.data.user) {
        const user = response.data.user;

        const isProfileIncomplete = !user.name || !user.email || !user.address;

        if (isProfileIncomplete) {
          saveUser(user as TUserData);
          setTempDataState({
            phone_code: response.data.phone_code ?? tempData?.phone_code ?? "",
            phone_number:
              response.data.phone_number ?? tempData?.phone_number ?? "",
            temp_token: currentTempToken,
            is_registered: response.data.user.is_registration_needed,
            requiresAddress: true,
          });
          return {
            success: true,
            message: response.message,
          };
        } else {
          saveUser(user as TUserData);
          setTempDataState(null);
          closeModal();
          return {
            success: true,
            message: response.message || "Login successful",
          };
        }
      } else {
        setTempDataState({
          phone_code: response.data.phone_code ?? tempData?.phone_code ?? "",
          phone_number:
            response.data.phone_number ?? tempData?.phone_number ?? "",
          temp_token: currentTempToken,
          is_registered: false,
          requiresAddress: true,
        });
        return {
          success: true,
          message: response.message,
        };
      }
    } catch (error) {
      console.error("OTP Verify Error:", error);
      return { success: false, message: "Network error" };
    }
  };

  const submitAddress = async (data: {
    name: string;
    pincode: string;
    state: string;
    city: string;
    email: string;
    street: string;
  }): Promise<{ success: boolean; message: string; user?: TUserData }> => {
    try {
      if (!hasSession) {
        return {
          success: false,
          message: "Authentication required",
        };
      }

      const response = await frontendApi.postAddress({
        name: data.name,
        email: data.email,
        city: data.city,
        pincode: data.pincode,
        state: data.state,
        street: data.street,
      });

      if (!response?.success) {
        return {
          success: false,
          message: response?.message || "Failed to add address",
        };
      }

      setTempDataState(null);
      closeModal();
      queryClient.invalidateQueries({ queryKey: ["profile"] });

      return {
        success: true,
        message: response.message || "address added successfully",
      };
    } catch (error) {
      console.error("Submit Address Error:", error);
      return { success: false, message: "Network error" };
    }
  };

  interface AddressData {
    name: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    email: string;
  }
  const updateCustomerAddress = async (
    id: string,
    data: AddressData
  ): Promise<{
    success: boolean;
    message: string;
    data?: {
      name: string;
      street: string;
      city: string;
      state: string;
      pincode: string;
      email: string;
    };
  }> => {
    try {
      if (!hasSession) {
        return {
          success: false,
          message: "Authentication required",
          data: undefined,
        };
      }

      const response = await frontendApi.updateCustomerAddress(id, {
        name: data.name,
        email: data.email,
        city: data.city,
        pincode: data.pincode,
        state: data.state,
        street: data.street,
      });

      if (!response) {
        return {
          success: false,
          message: "Failed to update address",
          data: undefined,
        };
      }

      queryClient.invalidateQueries({ queryKey: ["customer-address"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });

      const responseData = {
        name: (response as any).name || data.name,
        street: (response as any).street || data.street,
        city: (response as any).city || data.city,
        state: (response as any).state || data.state,
        pincode: (response as any).pincode || data.pincode,
        email: (response as any).email || data.email,
      };

      return {
        success: true,
        message: "Address updated successfully",
        data: responseData,
      };
    } catch (error: any) {
      console.error("Update Address Error:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Network error",
        data: undefined,
      };
    }
  };
  const logout = () => {
    frontendApi.logout();
    setUserState(null);
    setHasSession(false);
    setTempDataState(null);
    removeUser();
    queryClient.removeQueries({ queryKey: ["order-history"] });
    queryClient.removeQueries({ queryKey: ["customer-address"] });
  };

  const value = {
    isModalOpen,
    openModal,
    closeModal,
    user,
    tempData,
    isLoggedIn: hasSession && !!user,
    isAuthReady,
    login,
    verifyOTP,
    submitAddress,
    logout,
    updateCustomerAddress,
    requiresAddress: tempData?.requiresAddress || false,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
