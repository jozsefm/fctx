type FetchError = typeof Error & {
  response?: any
  data?: any
}
// TODO workaround for handling unrelated error, remove when error is resolved
type FatchAny = (args?: any[]) => Promise<any>

const fetchAny = fetch as unknown as FatchAny;

export default async function fetchJson(...args) {
  try {
    const response = await fetchAny(...args);

    // if the server replies, there's always some data in json
    // if there's a network error, it will throw at the previous line
    const data = await response.json();

    if (response.ok) {
      return data;
    }

    const error = new Error(response.statusText) as unknown as FetchError;
    error.response = response;
    error.data = data;
    throw error;
  } catch (error) {
    if (!error.data) {
      error.data = { message: error.message };
    }
    throw error;
  }
}