import { apiRequest, isLiveApi, mockDelay } from "./apiClient.js";
import { LEDGER_CATEGORIES, LEDGER_ENTRIES } from "../data/ledgerData.js";

export async function getLedgerArchive() {
  if (isLiveApi) return apiRequest("/ledger");
  return mockDelay({ categories: LEDGER_CATEGORIES, entries: LEDGER_ENTRIES });
}
