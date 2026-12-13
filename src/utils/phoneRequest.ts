export const PHONE_REQUEST_COOLDOWN_MS = 24 * 60 * 60 * 1000;

interface PhoneRequestInput {
  phoneRequest?: { available?: boolean; requested_at?: string | null } | null;
  isAgent: boolean;
  isMine: boolean;
  canReplyAll: boolean;
  isResolved?: boolean;
  now?: number;
}

/** Whether the "Ask for number" button shows, and whether a request is already waiting. Same rules as the API. */
export const getPhoneRequestState = ({ phoneRequest, isAgent, isMine, canReplyAll, isResolved = false, now = Date.now() }: PhoneRequestInput) => {
  // A coworker's resolved chat stays read-only, like the reply box.
  const allowed = !isAgent || isMine || (canReplyAll && !isResolved);
  if (!phoneRequest?.available || !allowed) return { show: false, waiting: false };
  const requestedAt = phoneRequest.requested_at ? new Date(phoneRequest.requested_at).getTime() : NaN;
  const waiting = Number.isFinite(requestedAt) && now - requestedAt < PHONE_REQUEST_COOLDOWN_MS;
  return { show: true, waiting };
};
