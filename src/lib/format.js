export const formatPrice = (value) => {
  if (value >= 1_000_000) {
    const millions = (value / 1_000_000).toFixed(2).replace(/\.?0+$/, "");
    return `$${millions} Million`;
  }
  return `$${value.toLocaleString("en-US")}`;
};

export const formatNumber = (value) => value.toLocaleString("en-US");

export const priceBands = [
  { id: "any", label: "Any price", min: 0, max: Infinity },
  { id: "under-2", label: "Under $2M", min: 0, max: 2_000_000 },
  { id: "2-3", label: "$2M – $3M", min: 2_000_000, max: 3_000_000 },
  { id: "3-5", label: "$3M – $5M", min: 3_000_000, max: 5_000_000 },
  { id: "5-plus", label: "$5M and above", min: 5_000_000, max: Infinity },
];

export const sortOptions = [
  { id: "featured", label: "Featured first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "beds-desc", label: "Most bedrooms" },
  { id: "size-desc", label: "Largest" },
];
