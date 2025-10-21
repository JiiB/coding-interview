// Task: Optimize the following code to load assets concurrently instead of sequentially.

async function loadAssets(assetUrls) {
  const assetPromises = assetUrls.map(async (url) => {
    try {
      const data = await fetchAsset(url);
      return processAsset(data);
    } catch (error) {
      console.warn(`Failed to load ${url}:`, error);
      return null;
    }
  });

  return await Promise.all(assetPromises);
}

function fetchAsset(url) {
  // Simulate network fetch with a delay, you can't change this function
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ url, data: `data from ${url}` });
    }, 500);
  });
}

function processAsset(data) {
  console.log(`Processing asset from ${data.url}`);
  // Pretend this is CPU-intensive processing, you can't change this function
  return { ...data, processed: true };
}

// Example usage
const assetUrls = [
  "asset1.png",
  "asset2.png",
  "asset3.png",
  "asset4.png",
  "asset5.png",
];

loadAssets(assetUrls).then(console.log);
