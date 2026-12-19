import { apiRequest, isLiveApi, mockDelay } from "./apiClient.js";
import {
  TABLE_PERKS,
  TABLE_TIME_SLOTS,
  VIP_PERKS,
  VIP_TIME_SLOTS,
} from "../data/reservationData.js";

export async function getReservationMeta(type = "table") {
  if (isLiveApi) return apiRequest(`/reservations/meta?type=${type}`);
  return mockDelay({
    timeSlots: type === "vip" ? VIP_TIME_SLOTS : TABLE_TIME_SLOTS,
    perks: type === "vip" ? VIP_PERKS : TABLE_PERKS,
  });
}

export async function submitReservation(payload) {
  if (isLiveApi) {
    return apiRequest("/reservations", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }
  const prefix = payload.type === "vip" ? "VIP" : "TBL";
  return mockDelay({
    referenceId: `VD-${prefix}-${Math.floor(10000 + Math.random() * 90000)}`,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    ...payload,
  }, 320);
}
