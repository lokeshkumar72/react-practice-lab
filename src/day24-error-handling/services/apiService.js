const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const fetchPosts = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    return data.slice(0, 10);
  } catch (error) {
    throw new Error(error.message || "Something went wrong while fetching posts.");
  }
};
