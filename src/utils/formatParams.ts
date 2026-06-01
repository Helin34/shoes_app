const formatParams = (params: Record<string, string>) => {
  let query = "?";

  Object.entries(params).forEach(([key, value]) => {
    if (!value) return;

    if (key === "price") {
      query += `price_lte=${value}&`;
      return;
    }

    const values = value.split(",");

    values.forEach((v) => {
      query += `${key}_like=${v}&`;
    });
  });

  return query.slice(0, -1); // son & sil
};
export default formatParams;