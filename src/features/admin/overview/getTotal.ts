// Ro'yxat endpointidan faqat umumiy sonni (total) oladi: ?limit=1 bilan so'rov yuboradi.
import {api} from "../../common/api.ts";

export async function getTotal(url: string, params: object = {}) {
  const response = await api.get<{ total: number }>(url, {params: {...params, limit: 1}});
  return response.data.total;
}
