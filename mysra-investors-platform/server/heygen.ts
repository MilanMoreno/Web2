/**
 * HeyGen API proxy to avoid CORS issues
 */

const HEYGEN_API_KEY = "sk_V2_hgu_kRQbKe595ty_Hn2dfH4rnXTH46LnfBIZ3sJwAL2Sotkt";

export async function createHeyGenToken(): Promise<{ token: string }> {
  try {
    const response = await fetch("https://api.heygen.com/v1/streaming.create_token", {
      method: "POST",
      headers: {
        "x-api-key": HEYGEN_API_KEY,
        "Content-Type": "application/json",
        "accept": "application/json",
      },
      body: JSON.stringify({}),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("HeyGen API error:", errorText);
      throw new Error(`HeyGen API returned ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    
    if (!data.data || !data.data.token) {
      throw new Error("Invalid response from HeyGen API");
    }

    return { token: data.data.token };
  } catch (error) {
    console.error("Error creating HeyGen token:", error);
    throw error;
  }
}
