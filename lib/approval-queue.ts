import type { OfferRequestStatus } from "@/lib/generated/prisma";

export const OFFER_REQUEST_STATUS_FILTERS = [
  "ALL",
  "PENDING",
  "APPROVED",
  "REJECTED",
] as const;

export type OfferRequestStatusFilter =
  (typeof OFFER_REQUEST_STATUS_FILTERS)[number];

export function parseOfferRequestStatusFilter(
  value: string | undefined
): OfferRequestStatusFilter {
  if (
    value === "ALL" ||
    value === "PENDING" ||
    value === "APPROVED" ||
    value === "REJECTED"
  ) {
    return value;
  }
  return "PENDING";
}

export function toPrismaStatusFilter(
  filter: OfferRequestStatusFilter
): OfferRequestStatus | undefined {
  if (filter === "ALL") return undefined;
  return filter;
}
