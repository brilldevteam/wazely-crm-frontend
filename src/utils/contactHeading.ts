interface HeadingContact {
  name?: string | null;
  phone_number?: string | null;
}

/** The contact's title, and the phone number to show under it when that adds something. */
export const getContactHeading = (contact: HeadingContact | undefined, isNumberHidden: boolean) => {
  const name = contact?.name?.trim() || "";
  if (isNumberHidden) return { title: name || "Customer", number: null };
  const phone = contact?.phone_number?.trim() || "";
  return { title: name || phone || "WhatsApp user", number: phone && phone !== name ? phone : null };
};
