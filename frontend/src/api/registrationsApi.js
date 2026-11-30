const BASE_URL = "http://100.100.130.37:5205/api/registrations";

export async function getRegistrations({
  participantName = "",
  search = "",
  type = "All",
  status = "All",
  page = 1,
  pageSize = 5,
} = {}) {
  const params = new URLSearchParams({
    participantName: participantName || search,
    page: String(page),
    pageSize: String(pageSize),
  });

  if (type !== "All") {
    params.set("type", type);
  }

  if (status !== "All") {
    params.set("status", status);
  }

  const response = await fetch(`${BASE_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch registrations.");
  }

  const data = await response.json();

  return {
    items: data.registrations ?? data.items ?? [],
    page: data.page,
    pageSize: data.pageSize,
    totalCount: data.totalCount,
    totalPages: data.totalPages,
  };
}

export async function getSummary() {
  const response = await fetch(`${BASE_URL}/summary`);

  if (!response.ok) {
    throw new Error("Failed to fetch registration summary.");
  }

  return response.json();
}