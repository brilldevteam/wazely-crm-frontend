/** What the user may do with a contact's segments in chat. Same rules as the segment API. */
export const getSegmentAccess = (role: string | undefined, hasPermission: (slug: string) => boolean) => {
  const can = (slug: string) => role !== "agent" || hasPermission(slug);
  const canView = can("view.segments");
  const canAdd = canView && can("update.segments");
  const canRemove = canView && can("delete.segments");
  return { canView, canAdd, canRemove, showBox: canAdd || canRemove };
};
