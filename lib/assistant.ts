/**
 * The portal assistant's canned guidance, ported from the design canvas.
 * Keyword matching only — no model call, no data leaves the browser.
 */
export function assistantAnswer(question: string): string {
  const t = (question || '').toLowerCase();
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  if (has('scam', 'fraud', 'lost money', 'cheated', 'money'))
    return 'Act within the golden hour. Call 1930 immediately, then file a complaint under "Financial fraud" on this portal with the transaction reference, the beneficiary account or UPI ID, and screenshots. Early reporting is what allows the bank to hold the funds.';

  if (has('deepfake', 'video call', 'voice', 'clone'))
    return 'Watch for lip-sync lag, irregular blinking, and a caller who will not turn their head or accept a callback. End the call and reach the person on a number you already have. See Resources → AI Fraud Analysis for the full checklist.';

  if (has('document', 'evidence', 'need to file', 'upload'))
    return 'Keep ready: your ID proof, the incident date and time, the suspect details you have (number, UPI ID, URL or account), transaction receipts, and screenshots or recordings. Files up to 5 MB each can be attached to the complaint.';

  if (has('status', 'track', 'acknowledg'))
    return 'Open Track Complaint and enter the acknowledgement number you received when filing. Updates are also sent by SMS as the case moves between officers.';

  if (has('anonym', 'child', 'women', 'cseam'))
    return 'Complaints about crimes against women and children can be filed anonymously — no personal details are required. Choose "Report anonymously" under Report Crime.';

  if (has('helpline', '1930', 'call'))
    return 'The national cyber-fraud helpline is 1930, open 24 × 7. For emergencies contact your local police.';

  return 'I can help with reporting a cyber crime, gathering evidence, tracking a complaint, and spotting AI-generated fraud. Try asking about one of those, or call 1930 if money has already left your account.';
}
