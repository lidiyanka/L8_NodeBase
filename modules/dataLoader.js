async function loadData(url) {
  const result = {
    data: [],
    isLoading: true,
    error: null
  };

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    result.data = await response.json();
    result.isLoading = false;
    return result;
  } catch (error) {
    result.isLoading = false;
    result.error = error.message;
    return result;
  }
}

module.exports = {
  loadData
};
