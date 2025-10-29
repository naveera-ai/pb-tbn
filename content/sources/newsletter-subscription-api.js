import {
  NEWSLETTER_SUBSCRIPTION_URL,
  API_AUTHORIZATION,
} from "fusion:environment";

const params = {
  email: "text"
};

async function fetch({ email }) {
  try {
    const response = await fetch(NEWSLETTER_SUBSCRIPTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: API_AUTHORIZATION,
      },
      body: JSON.stringify({ email }),
    });

    return response.json();
  } catch (err) {
    return { error: true, message: "Request failed" };
  }
}

export default {
  fetch,
  params
};