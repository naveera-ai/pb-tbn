import axios from "axios";
import { API_BASE_URL, API_AUTHORIZATION } from "fusion:environment";

const USE_AXIOS = true;

const IS_LOCAL =
  typeof window !== "undefined"
    ? window.location.hostname.includes("localhost")
    : process?.env?.NODE_ENV !== "production";

const fetch = async (query, { sendRequest }) => {
  const { email } = query;

  if (!email) {
    return { success: false, error: "No email provided" };
  }

  const url = `${API_BASE_URL}/v1/tbnNewletterSubscription`;
  const headers = {
    "Content-Type": "application/json",
    Authorization: API_AUTHORIZATION,
  };

  try {
    let status;
    let data;

    //Use axios
    if (USE_AXIOS) {
      if (IS_LOCAL) {
        console.log("[Newsletter API] Using Axios mode...");
      }

      const response = await axios.post(url, { email }, { headers });
      status = response.status;
      data = response.data;
    }
    //Use sendRequest
    else {
      if (IS_LOCAL) {
        console.log("[Newsletter API] Using Fusion sendRequest()...");
      }

      const response = await sendRequest({
        url,
        method: "POST",
        headers,
        body: JSON.stringify({ email }),
      });

      status = response?.statusCode;
      data = response?.body ? JSON.parse(response.body) : null;

      if (IS_LOCAL) {
        console.log("[Newsletter API] Raw Fusion response:", response);
      }
    }

    if (status === 204 || (status >= 200 && status < 300)) {
      if (IS_LOCAL) {
        console.log("[Newsletter API] Subscription success:", data);
      }

      return {
        success: true,
        message: "Thank you! You're all signed up!",
        data,
      };
    }

    if (IS_LOCAL) {
      console.warn("[Newsletter API] Subscription failed:", data);
    }

    return {
      success: false,
      error: data?.message || "Subscription failed. Please try again.",
    };
  } catch (err) {
    if (IS_LOCAL) {
      console.error("[Newsletter API] Exception:", err);
    }

    return {
      success: false,
      error: "Unable to connect. Please try again later.",
    };
  }
};

export default {
  schemaName: "newsletter-subscription-api",
  fetch,
  ttl: 0,
  params: [
    {
      name: "email",
      displayName: "Subscriber Email",
      type: "text",
      required: true,
    },
  ],
};