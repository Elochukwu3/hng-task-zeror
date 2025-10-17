import { API_URL } from "../constants/data";
import status from "../constants/statusMsg";

interface CatFactResponse {
  fact: string;
}

const fetchCatFact = async () => {
  const retries = 2;

  for (let attempt = 0; attempt < retries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch(API_URL!, {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`${status.http_error} ${response.status}`);
      }

      const data = (await response.json()) as CatFactResponse;
      if (!data?.fact || typeof data.fact !== "string") {
        throw new Error(status.missing_cat_fact);
      }
      return data.fact;
    } catch (error) {
      clearTimeout(timeoutId);
      if (attempt === retries) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }
  throw new Error(status.cat_error);
};
export default fetchCatFact;
