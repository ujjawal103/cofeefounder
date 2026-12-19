import { apiRequest, isLiveApi, mockDelay } from "./apiClient.js";
import {
  INTERACTION_BASES,
  INTERACTION_FINISHES,
  INTERACTION_INFUSIONS,
  MENU_CATEGORIES,
  MENU_ITEMS,
} from "../data/menuData.js";

export async function getMenu() {
  if (isLiveApi) return apiRequest("/menu");
  return mockDelay({ categories: MENU_CATEGORIES, items: MENU_ITEMS });
}

export async function getInteractionOptions() {
  if (isLiveApi) return apiRequest("/menu/interaction-options");
  return mockDelay({
    bases: INTERACTION_BASES,
    infusions: INTERACTION_INFUSIONS,
    finishes: INTERACTION_FINISHES,
  });
}

export async function saveCustomCreation(payload) {
  if (isLiveApi) {
    return apiRequest("/menu/custom-creations", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }
  return mockDelay({
    id: `VD-${Math.floor(1000 + Math.random() * 9000)}`,
    status: "saved",
    ...payload,
  }, 240);
}
