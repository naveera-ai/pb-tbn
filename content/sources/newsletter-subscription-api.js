import {
  NEWSLETTER_SUBSCRIPTION_URL,
  API_AUTHORIZATION,
} from "fusion:environment";

const params = {
  email: "text",
};

async function fetchContentSource({ email }) {
  try {
    const response = await fetch(NEWSLETTER_SUBSCRIPTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: API_AUTHORIZATION,
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      return { success: false, error: data.message || "Something went wrong" };
    }

    return { success: true, data };
  } catch (err) {
    return { success: false, error: "Request failed" };
  }
}

export default {
  fetch: fetchContentSource,
  params,
};