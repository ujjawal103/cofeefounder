import { apiRequest, isLiveApi, mockDelay } from "./apiClient.js";
import { FRANCHISE_TIERS } from "../data/franchiseData.js";

export async function getFranchiseTier(slug) {
  if (isLiveApi) return apiRequest(`/franchise/${slug}`);
  return mockDelay(FRANCHISE_TIERS[slug] || FRANCHISE_TIERS["premium-cafe"]);
}

export async function submitFranchiseInquiry(payload) {
  if (isLiveApi) {
    return apiRequest("/franchise/inquiries", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }
  return mockDelay({
    inquiryId: `VD-FR-${Math.floor(10000 + Math.random() * 90000)}`,
    status: "received",
    ...payload,
  }, 320);
}
