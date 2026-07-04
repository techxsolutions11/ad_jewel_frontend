import { useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export interface IReturnRecord {
  success: boolean;
  data: any;
  message?: string;
  statusCode?: number;
}

const useApiCallUtils = () => {
  const BaseUrl = (import.meta.env.VITE_API_BASE_URL as string) || "";
  const navigate = useNavigate();
  const getToken = useCallback(() => localStorage.getItem("token"), []);

  const checkAuth = useCallback(() => {
    const token = getToken();
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return null;
    }
    return token;
  }, [getToken, navigate]);

  const handleResponse = useCallback(
    (res: any): IReturnRecord => ({
      success: true,
      data: res.data?.data || res.data,
      message: res.data?.message,
      statusCode: res.status,
    }),
    [],
  );

  const handleError = useCallback(
    (error: any): IReturnRecord => {
      const message = error?.response?.data?.message || "Something went wrong";

      if (error?.response?.status === 401) {
        localStorage.clear();
        navigate("/login");
      }

      toast.error(message);

      return {
        success: false,
        data: null,
        message,
        statusCode: error?.response?.status,
      };
    },
    [navigate],
  );

  const get = useCallback(
    async (url: string): Promise<IReturnRecord> => {
      const token = checkAuth();
      if (!token) return { success: false, data: null };

      try {
        const res = await axios.get(`${BaseUrl}/v1/${url}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, checkAuth, handleResponse, handleError],
  );

  const post = useCallback(
    async (url: string, data: any): Promise<IReturnRecord> => {
      const token = checkAuth();
      if (!token) return { success: false, data: null };

      try {
        const res = await axios.post(`${BaseUrl}/v1/${url}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, checkAuth, handleResponse, handleError],
  );

  const put = useCallback(
    async (url: string, data: any): Promise<IReturnRecord> => {
      const token = checkAuth();
      if (!token) return { success: false, data: null };

      try {
        const res = await axios.put(`${BaseUrl}/v1/${url}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, checkAuth, handleResponse, handleError],
  );

  const patch = useCallback(
    async (url: string, data: any): Promise<IReturnRecord> => {
      const token = checkAuth();
      if (!token) return { success: false, data: null };

      try {
        const res = await axios.patch(`${BaseUrl}/v1/${url}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, checkAuth, handleResponse, handleError],
  );

  const remove = useCallback(
    async (url: string): Promise<IReturnRecord> => {
      const token = checkAuth();
      if (!token) return { success: false, data: null };

      try {
        const res = await axios.delete(`${BaseUrl}/v1/${url}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, checkAuth, handleResponse, handleError],
  );

  const publicGet = useCallback(
    async (url: string): Promise<IReturnRecord> => {
      try {
        const res = await axios.get(`${BaseUrl}/v1${url}`);
        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, handleResponse, handleError],
  );

  const publicPost = useCallback(
    async (url: string, data: any): Promise<IReturnRecord> => {
      try {
        const res = await axios.post(`${BaseUrl}/v1/${url}`, data);
        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, handleResponse, handleError],
  );

  const postMultipart = useCallback(
    async (url: string, formData: FormData): Promise<IReturnRecord> => {
      const token = checkAuth();
      if (!token) return { success: false, data: null };

      try {
        const res = await axios.post(`${BaseUrl}/v1/${url}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });

        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, checkAuth, handleResponse, handleError],
  );

  const putMultipart = useCallback(
    async (url: string, formData: FormData): Promise<IReturnRecord> => {
      const token = checkAuth();
      if (!token) return { success: false, data: null };

      try {
        const res = await axios.put(`${BaseUrl}/v1/${url}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });

        return handleResponse(res);
      } catch (error) {
        return handleError(error);
      }
    },
    [BaseUrl, checkAuth, handleResponse, handleError],
  );

  return {
    get,
    post,
    put,
    patch,
    remove,
    publicGet,
    publicPost,
    postMultipart,
    putMultipart,
  };
};

export default useApiCallUtils;
