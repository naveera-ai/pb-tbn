import {
  API_BASE_URL,
  API_AUTHORIZATION,
} from "fusion:environment";

async function fetchContentSource(query, { sendRequest }) {
  const { email } = query;
  
  if (!email) {
    return { success: false, error: "No email provided" };
  }

  try {
    const response = await sendRequest({
      url: API_BASE_URL + '/v1/tbnNewletterSubscription',
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        Authorization: API_AUTHORIZATION,
      },
      body: JSON.stringify({ email }),
    });

    console.log("API Response status:", response.statusCode);

    if (response.statusCode === 204) {
      return { 
        success: true, 
        message: "Thank you! You're all signed up!" 
      };
    }

    if (response.statusCode >= 200 && response.statusCode < 300) {
      return { 
        success: true, 
        message: "Thank you! You're all signed up!" 
      };
    }

    return { 
      success: false, 
      error: "Subscription failed. Please try again." 
    };

  } catch (err) {
    console.error("Newsletter API error:", err);
    return { 
      success: false, 
      error: "Unable to connect. Please try again later." 
    };
  }
}

export default {
  fetch: fetchContentSource,
  ttl: 0,
};