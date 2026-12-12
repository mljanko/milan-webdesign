export const proposalRecipient = "info@milan-webdesign.ch";
export const proposalSubject = "Einwilligung Website-Vorschlag";
export const proposalConsent =
  "Ich bin damit einverstanden, dass Milan Webdesign mir einmalig einen Website-Vorschlag per E-Mail zusendet.";
export const companyUid = /^CHE-[0-9]{3}\.[0-9]{3}\.[0-9]{3}$/;

export function prepareProposalEmail(uid: string) {
  const normalized = uid.trim().toUpperCase();
  if (!companyUid.test(normalized)) return null;

  const body = [proposalConsent, `UID: ${normalized}`].join("\r\n");
  const href = `mailto:${proposalRecipient}?subject=${encodeURIComponent(proposalSubject)}&body=${encodeURIComponent(body)}`;
  return { body, href };
}