const BASE_URL = "http://localhost:3000";

export async function getProviders() {
  try {
    const res = await fetch(`${BASE_URL}/api/providers`);

    const data = await res.json();

    return data;
  } catch (err) {
    console.log(err);
  }
}
