// Portal content, ported verbatim from the Claude Design canvas
// ("Announcements.dc.html"). Copy is authored content — edit here, not in
// the components.

export type Contact = {
  no: number; state: string;
  nodalName: string; nodalRank: string; nodalEmail: string;
  grName: string; grRank: string; grPhone: string; grEmail: string;
};
export type Faq = { q: string; a: string[] };
export type SafetyTipGroup = { title: string; items: string[] };
export type LinkDoc = { title: string; url: string; note?: string };
export type Manual = { title: string; url: string; isNew: boolean; body: string };
export type Notice = {
  day: string; month: string; date: string; kind: string; ref: string;
  size: string; title: string; body: string;
};
export type Advisory = { slotId: string; date: string; title: string; body: string };
/** The system's semantic tone vocabulary — the only colour a content row carries. */
export type Tone =
  | 'primary' | 'error' | 'success' | 'warning'
  | 'information' | 'feature' | 'away' | 'neutral';

/** The subset the icon tile and stat tile carry — `away` is a badge-only tone. */
export type TileTone = Exclude<Tone, 'away'>;

export type AiStat = { value: string; label: string; note: string; tone: TileTone; glyph: string };
export type AiCase = { title: string; meta: string; amount: string; status: string; tone: TileTone; glyph: string };
export type AiMode = { n: string; title: string; share: string; body: string; signs: string[] };
export type Numbered = { n: string; title?: string; text?: string; body?: string };
export type Platform = { initials: string; name: string; body: string; url: string; slotId: string };
export type ReportType = { title: string; body: string; optionA: string; optionB: string; tone: TileTone; glyph: string };
export type HelpCategory = { title: string; body: string; tone: TileTone; glyph: string; href: string };

const CONTACT_ROWS: string[][] = [
    ['Andaman & Nicobar','Sh. Jitendra Kumar Meena, IPS','SSP (CID)','spcid.and@nic.in','Smt. Sindhu Pillai A, IPS','DIGP (Intl.)','03192-232334','igp.and@nic.in'],
    ['Andhra Pradesh','Sh. Adhiraj Singh Rana','IPS, SP Cyber Crimes, CID','cybercrimes1930@cid.appolice.gov.in','SP Cyber Crimes, CID','Superintendent of Police','0863-2340559','cybercrimes-cid@ap.gov.in'],
    ['Arunachal Pradesh','Sh. Shivendu Bhushan','IPS','spsit@arunpol.nic.in','Sh. Take Ringu, IPS','IGP (Crime)','9436040703','takeringu@ips.gov.in'],
    ['Assam','Sh. Saurav Jyoti Saikia','APS, SP Cyber Crime-2, CID','sp-cid-cyber2@assampolice.gov.in','Sh. Debaraj Upadhaya, IPS','IGP, CID','0361-2521618','igp-cid@assampolice.gov.in'],
    ['Bihar','Shri Sushil Kumar','IPS, SP','cybercell-bih@nic.in','Shri Rajesh Tripathi','SSP','0612-2238098','cybercell-bih@nic.in'],
    ['Chandigarh','Ms. Geetanjali','SP, Cyber Crime','spops-chd@nic.in','Sh. Raj Kumar Singh, IPS','IGP-UT','0172-2700056','dig-chd@nic.in'],
    ['Chhattisgarh','Sh. Kavi Gupta','AIG','aigtech-phq.cg@gov.in','Shri Girija Shankar Jaiswal','DIG (Technical Services)','0771-2511989','girijashankar.ips@gov.in'],
    ['Dadra & Nagar Haveli and Daman & Diu','Sh. Ketan Bansal','IPS','sp-dmn-dd@nic.in','Sh. Vikramjit Singh, IPS','DIGP','0260-2220140','digp-daman-dd@nic.in'],
    ['Delhi','Sh. Vinit Kumar, IPS','DCP/IFSO','dcp-ifso@delhipolice.gov.in','Sh. Rajneesh Gupta, IPS','Jt. CP, IFSO Special Cell','011-20892633','jointcp.ifsosplcell@delhipolice.gov.in'],
    ['Goa','Shri Rajendra Raut Dessai','SP, Cyber Crime','spcyber@goapolice.gov.in','Sh. Paramaditya','DIGP','0832-2420883','digpgoa@goapolice.gov.in'],
    ['Gujarat','Shri Vivek Bheda','Superintendent of Police','cc-cid@gujarat.gov.in','Sh. S. G. Trivedi','IGP','079-23250798','cc-cid@gujarat.gov.in'],
    ['Haryana','Sh. Sibash Kabiraj','IPS, ADGP Cyber Haryana','sp-cybercrimephq.pol@hry.gov.in','Sh. Mayank Gupta','SP','0172-2524058','sp-cybercrimephq.pol@hry.gov.in'],
    ['Himachal Pradesh','Sh. Mohit Chawla, IPS','DIG','dig-cybercr-hp@nic.in','Sh. D. K. Chaudhary','DIGP/Crime','0177-2620331','adgp-cid-hp@nic.in'],
    ['Jammu & Kashmir','Sh. Ramnesh Gupta','JEPS, SSP CICE J&K','ssp-cicejk@jkpolice.gov.in','Sh. RR Swan','DGP','0191-25822926','adgpcidjk@jkpolice.gov.in'],
    ['Jharkhand','Sh. Ehtesham Waquarib','IPS, SP, CID','sp-cid@jhpolice.gov.in','—','SP Cyber Crime, CID','0651-2220060','cyberps@jhpolice.gov.in'],
    ['Karnataka','Sh. S Ravi','ADGP/Intl.','spctrcid@ksp.gov.in','Sri Shantanu Sinha, IPS','DIG, Cyber Crimes, Narcotics, CID','080-22942475','spctrcid@ksp.gov.in'],
    ['Kerala','Sh. Ankit Ashokan','IPS, SP Cyber Crime','spcyberops.pol@kerala.gov.in','Sh. H Venkatesh, IPS','ADGP','0471-2300042','adgpcyberops.pol@kerala.gov.in'],
    ['Ladakh','Sh. Altaf Ahmad Shah','IPS, SSP','soto-igp@police.ladakh.gov.in','Sh. Deepak Digra, JKPS','SP (AIG CIV PHQ UT Ladakh)','9541902324','aig-civl@police.ladakh.gov.in'],
    ['Lakshadweep','Sh. Utkarsha','IPS, SP Cyber Crime','lak-sop@nic.in','Sh. Hareshwar V Swami, IPS','SP (L&O)','04896-262258','lak-sop@nic.in'],
    ['Madhya Pradesh','Sh. Shiyas A','IG Cyber','dig2-cybercell@mppolice.gov.in','Shri Shiyas A','DIG Cyber','—','dig2-cybercell@mppolice.gov.in'],
    ['Maharashtra','Sh. Sanjay Shintre','DIG Cyber Crime Maharashtra','dig.cbr-mah@gov.in','Sh. Sanjay Vilas Shintre','SP','022-22160080','sp.cbr-mah@gov.in'],
    ['Manipur','Shri N. John','Superintendent of Police','sp-cybercrime.mn@manipur.gov.in','Sh. Ningshem Worngam','DIGP (Int)','0385-2444888','grievance.ncrp@gmail.com'],
    ['Meghalaya','Shri Basant Kumar Mishra, MPS','DSP','ccw-meg@gov.in','Shri Dheeraj Yadav, IPS','SP (Cyber)','9402519391','ccw-meg@gov.in'],
    ['Mizoram','Sh. Zonun Sanga','MPS','cybercrime.sp@mizoram.gov.in','Sh. Devesh Chandra Srivastava, IPS','DGP','0389-2334682','polmizo@rediffmail.com'],
    ['Nagaland','Sh. Vikram M Khalate','IPS, IGP CID','spcyber-ngl@gov.in','Sh. Sandeep M. Tamgadge, IPS','ADGP (L&O)','6009308003','adgplo.ngl@gov.in'],
    ['Odisha','Shri Shefeen Ahamed K, IPS','IGP, CID CB','igp2-cidcb@odishapolice.gov.in','Sh. Arun Bothra, IPS','ADGP','0674-2913100','adgcidcb.orpol@nic.in'],
    ['Puducherry','Ms. Shruti Yaragatti, IPS','SP Cyber Crime','cybercell-police.py@gov.in','Sh. Dr. VJ Chandran','IGP','0413-2231313','igp@py.gov.in'],
    ['Punjab','Jashandeep Singh Gill','Superintendent of Police','aigcc@punjabpolice.gov.in','Sh. P. K. Sinha, IPS','ADGP, Cyber Crime','0172-2226258','igp.cyber.c.police@punjabpolice.gov.in'],
    ['Rajasthan','Shri Shantanu Kumar Singh','Superintendent of Police','sp.cybercrime@rajpolice.gov.in','Shri Sharat Kaviraj','Inspector General of Police','0141-2821741','sp.cybercrime@rajpolice.gov.in'],
    ['Sikkim','Sh. Tenzing Loden Lepcha','IPS, DIGP CB-CID','spcid@sikkimpolice.nic.in','Sh. Abhishek Dahal','Police Inspector / CID','9046245066','cybercrime666sk@gmail.com'],
    ['Tamil Nadu','Ms. Shahnaz Illiyas','Superintendent of Police, Cyber','sp1-ccdtnpolice@gov.in','Sh. D. Ashok Kumar','SP (Other Cyber Crimes)','044-29580300','sp1-ccdtnpolice@gov.in'],
    ['Telangana','Ms. B. Sai Sri','SP TGCSB','spoperations-csb-ts@tspolice.gov.in','Smt. Shikha Goel, IPS','Director, TSCSB','040-29320049','director-tscsb@tspolice.gov.in'],
    ['Tripura','Sh. Nabadwip Jamatia','TPS','spcybercrime@tripurapolice.nic.in','Smt. Sudeshna Bhattacharyya, TPS','SP (SCRB)','0381-2376979','spscrb@tripurapolice.nic.in'],
    ['Uttarakhand','Sh. Nilesh Anand Bharne','IG Cyber Crime / STF','nileshanad.bharne@ips.gov.in','Sh. Ayush Agarwal','SSP/STF','0135-2655900','spstf-uk@nic.in'],
    ['Uttar Pradesh','Sh. Rajesh Kumar','SP, Cyber Crime','sp-cyber.lu@up.gov.in','Binod Kumar Singh','ADG','0522-2390538','adg-cybercrime.lu@up.gov.in'],
    ['West Bengal','Sh. Suresh Kumar Chadive','IPS, DIG Cyber Crime','dig1-ccw@policewb.gov.in','Shri Sanjay Singh, IPS','DG & IGP, Cyber Crime Wing','033-22021200','ncrp-ccw@policewb.gov.in']
  ];

export const CONTACTS: Contact[] = CONTACT_ROWS.map((r, i) => ({
  no: i + 1,
  state: r[0],
  nodalName: r[1], nodalRank: r[2], nodalEmail: r[3],
  grName: r[4], grRank: r[5], grPhone: r[6], grEmail: r[7],
}));

export const STATE_NAMES: string[] = CONTACT_ROWS.map((r) => r[0]);

export const FAQS: Faq[] = [
    { q: 'What is the purpose of the National Cyber Crime Reporting Portal?', a: ['This portal is an initiative of the Government of India to facilitate victims and complainants to report cyber crime complaints online. It caters to all types of cyber crime complaints, including Child Sexual Exploitative and Abuse Material (CSEAM), sexually explicit content, mobile crimes, online and social media crimes, financial frauds, ransomware, hacking, cryptocurrency crimes and online cyber trafficking.', 'The portal also provides an option for reporting an anonymous complaint for online sexually explicit content.'] },
    { q: 'What is CSEAM — Child Sexual Exploitative and Abuse Material?', a: ['CSEAM refers to material containing a sexual image, in any form, of a child who is abused or sexually exploited. Section 67(B) of the IT Act makes publishing or transmitting material depicting children in sexually explicit acts in electronic form punishable.'] },
    { q: 'Which types of cyber crime can I report on the portal?', a: ['Report crime related to women or children — complaints pertaining to CSEAM or sexually explicit content.', 'Report other cyber crimes — mobile crimes, online and social media crimes, financial frauds, ransomware, hacking, cryptocurrency crimes and online cyber trafficking.'] },
    { q: 'What information should I provide to report a complaint?', a: ['Under "report crime related to women or children" you may report anonymously — no personal information is required, but complaint details must be accurate and complete — or use report and track, where fields marked with a red asterisk are mandatory.', 'Register with your name and a valid Indian mobile number. An OTP is sent to that number and remains valid for 30 minutes. Once registered, you can file the complaint under the appropriate category and sub-category.'] },
    { q: 'Which State or UT should I select while reporting?', a: ['When reporting anonymously, select the State or UT where the incident happened. For a report about a website hosting such content, select your current State or UT of residence.', 'As a responsible citizen, prefer report and track so law enforcement can contact you for further details.'] },
    { q: 'What is considered evidence while filing a complaint?', a: ['Credit card receipts, bank statements, envelopes received by post or courier, brochures, online money transfer receipts, copies of email, webpage URLs, chat transcripts, screenshots of suspect mobile numbers, videos, images and any other relevant document.'] },
    { q: 'What action is taken if a false complaint is reported?', a: ['Providing false information may make the complainant liable to penal action under the Indian Penal Code.'] },
    { q: 'What happens once I report a complaint?', a: ['Complaints are handled by the concerned State or UT police authorities, based on the State or UT you selected while reporting.'] },
    { q: 'Will I be informed that my complaint was submitted successfully?', a: ['Yes. A confirmation appears in the portal, and complaints filed through report and track or report other cyber crime also receive an SMS and email with a complaint reference number.'] },
    { q: 'Can I check the status of my complaint?', a: ['Yes, if you filed through report and track or report other cyber crime. Use the acknowledgement number and the check status option on the portal.'] },
    { q: 'Can I withdraw my complaint?', a: ['A complaint filed under report women or child related crime cannot be withdrawn. A complaint filed under report cyber crime can be withdrawn before it is converted into an FIR.'] },
    { q: 'What is a hash value and what is its purpose?', a: ['A hash value is an alphanumeric value of fixed length that uniquely identifies data. It acts as a fingerprint for each digital file uploaded as evidence, ensuring the integrity of that evidence.'] },
    { q: 'Can I file a complaint if I was victimised by a foreign national or company?', a: ['Yes. Indian citizens may file complaints related to all types of cyber crime on the portal.'] },
    { q: 'Can a non-citizen file a complaint against an individual or company in India?', a: ['Yes. Select the appropriate section — report crime related to women or children, or report other cyber crimes — and follow the same registration process using a valid Indian mobile number.'] }
  ];

export const SAFETY_TIPS: SafetyTipGroup[] = [
    { title: '1. Cyber awareness and hygiene for parents', items: [
      'Talk to your children about potential online threats such as grooming, bullying and stalking, keep track of their online activities and set clear guidelines for internet and online game usage.',
      'Notice indicators of change in behaviour: if your child begins to spend more time online and starts being defensive or secretive about their online activities, it may be an indicator of cyber grooming.',
      'Protect your child from cyber grooming — the practice where someone builds an emotional bond with a child through social media or chat to gain trust for sexual exploitation.',
      'Children may remove privacy settings on social media to make more friends; discuss responsible use and help them select strong privacy settings.',
      'Never click suspicious links or attachments received in email, text message or social media from an unknown person — it may be an attempt to infect the computer with malware.',
      'Cover your webcams: a hacked web camera can be used to observe and record day-to-day activities.',
      'Install anti-virus software with parental control functionality on devices used by children and review the privacy settings of the social media sites they use.',
      'Keep software and the operating system up to date with the latest security patches, and never install software, games, music or apps from untrusted sources.',
      'Set secure browser settings: always choose the updated version of the browser and install safe browsing tools.'
    ] },
    { title: '2. Cyber awareness and hygiene for teens and young adults', items: [
      'Secure your online presence just as you secure yourself — without the right settings, photos and videos you post can be viewed, downloaded and used by others without your knowledge.',
      'Select the right privacy settings and content-sharing filters so that information, photos and videos are shared only with those you trust.',
      'Be selective about accepting friend requests from strangers; learn how to block someone making you uncomfortable and how to remove someone from your friends list.',
      'Remember to log out from social media websites after use, and secure your phone with a password.',
      'If you notice a fake account has been created in your name, inform the social media service provider immediately so the account can be blocked.',
      'Be mindful of your appearance on video chats and video calls — they can be recorded by the person on the other side and shared.',
      'Do not use a smartphone for taking sensitive personal photographs or videos; devices connected to cloud storage may retain them even after deletion from the phone.',
      'Protect yourself from cyber stalking: disable location services, refrain from sharing personal information with unknown persons, and consult relatives or friends if you think you are a victim.',
      'Beware of fake social media accounts — not all accounts are real and not all information on them is true.',
      'Be cautious with sensitive browsing: use shopping or banking sites only on your own device or a trusted network, never on a public computer, cyber cafe or free Wi-Fi.',
      'Deleted data on communication devices can be recovered — erase private information before sending a device for repair, servicing or sale.',
      'Protect your communication devices with a password, PIN, pattern or biometric, and install applications only from trusted sources.',
      'Report content related to Child Sexual Exploitative and Abuse Material (CSEAM) to the concerned social media website and on the National Cyber Crime Reporting Portal.'
    ] },
    { title: '3. Cyber awareness and hygiene for organisations', items: [
      'All organisations should have clear and strong HR policies on how to deal with Child Sexual Exploitative and Abuse Material (CSEAM).',
      'Organisations should have clear rules for the use of electronic devices provided by the organisation.',
      'If any employee is found possessing obscene or indecent content, proper investigation and action should be taken against them.',
      'Report any incidence of sharing or storage of obscene content within the organisation to the police; save a copy of the content as evidence with restricted access and delete all other copies.',
      'Publication, collection and distribution of CSEAM is illegal. Sections 67 and 67A of the Information Technology Act, 2000 make publication and distribution of sexually explicit material in electronic form a punishable offence, and Section 67B criminalises browsing, downloading, creation, publication and distribution of child pornography.'
    ] }
  ];

export const SAFETY_HANDBOOKS: LinkDoc[] = [
    { title: 'A Handbook for Students on Cyber Safety (Hindi)', url: 'https://cybercrime.gov.in/UploadMedia/CyberSafetyHindi.pdf' },
    { title: 'A Handbook for Students on Cyber Safety (English)', url: 'https://cybercrime.gov.in/UploadMedia/CyberSafetyEng.pdf' },
    { title: 'Handbook for Tackling Cyber Crimes', url: 'https://cybercrime.gov.in/UploadMedia/TSWSW-HandbookforTacklingCyberCrimes.pdf' },
    { title: 'For Students on Cyber Safety', url: 'https://cybercrime.gov.in/UploadMedia/index.html' }
  ];

export const MANUALS: Manual[] = [
    { title: 'Citizen manual — report RGR complaints', url: 'https://cybercrime.gov.in/UploadMedia/MHA-CitizenManualReportCPRGRcomplaints-v10.pdf', isNew: false, body: 'How to register and track complaints relating to rape, gang rape and child sexual abuse material on the portal.' },
    { title: 'Citizen manual — report cyber crime', url: 'https://cybercrime.gov.in/UploadMedia/MHA-CitizenManualReportOtherCyberCrime-v10.pdf', isNew: false, body: 'Step-by-step guidance for reporting other categories of cyber crime, including required details and evidence.' },
    { title: 'Citizen manual — financial cyber frauds reporting and management system', url: 'https://cybercrime.gov.in/UploadMedia/instructions_citizenreportingcyberfrauds.pdf', isNew: true, body: 'Instructions for citizens reporting financial cyber frauds through the reporting and management system.' }
  ];

export const NOTICES: Notice[] = [
    { day: '22', month: 'Aug', date: '22 Aug 2026', kind: 'Circular', ref: '24/2026-LS', size: '412 KB',
      title: 'All public announcements to be issued in eight scheduled languages',
      body: 'The Language Services Directorate will publish every circular, form and decision letter simultaneously in Hindi, English and six additional scheduled languages from 1 September 2026.' },
    { day: '18', month: 'Aug', date: '18 Aug 2026', kind: 'Recruitment', ref: '19/2026-EST', size: '286 KB',
      title: 'Recruitment for 214 Translation Officer posts — applications open',
      body: 'Applications are invited through the unified portal until 30 September 2026. Candidates may submit in the language of their choice.' },
    { day: '11', month: 'Aug', date: '11 Aug 2026', kind: 'Public notice', ref: '17/2026-PN', size: '158 KB',
      title: 'Regional passport counters closed on 1 September',
      body: 'All regional offices will remain closed for system migration and reopen at 08:30 on the next working day.' },
    { day: '04', month: 'Aug', date: '04 Aug 2026', kind: 'Tender', ref: '12/2026-PR', size: '1.2 MB',
      title: 'Tender for multilingual captioning and audio-description services',
      body: 'Sealed bids are to be received by the Procurement Section up to 15:00 on 12 September 2026.' }
  ];

export const ADVISORIES: Advisory[] = [
        { slotId: 'adv-1', date: 'May 13, 2026', title: 'Monthly Underground Banking Report — May 2026', body: 'A monthly overview of trends and suspected illicit activity in banking and payment infrastructure.' },
        { slotId: 'adv-2', date: 'October 31, 2025', title: 'Misuse of matrimonial platforms for investment and crypto frauds', body: 'Fraudsters register on Indian matrimonial platforms, including regional ones, using false identities.' },
        { slotId: 'adv-3', date: 'October 15, 2025', title: 'WhatsApp Web account renting scam using Facebook and Instagram', body: 'An emerging transnational crime trend identified by the National Cybercrime Threat Analytics Unit.' },
        { slotId: 'adv-4', date: 'April 08, 2025', title: 'Rise in fake CAPTCHA-filling job scams', body: 'A significant rise in complaints involving fraudulent CAPTCHA-filling work-from-home offers.' },
        { slotId: 'adv-5', date: 'March 06, 2025', title: '"Digital arrest" based cyber crime in India', body: 'Complaints regarding intimidation and blackmail by callers impersonating law enforcement.' },
        { slotId: 'adv-6', date: 'June 27, 2024', title: 'Fake job racket targeting Indian youth', body: 'An increase in incidents of Indian nationals falling victim to overseas fake job offers.' },
        { slotId: 'adv-7', date: 'October 17, 2022', title: 'Fraudsters using heat signatures of fingertips on keypads to crack passwords/PINs', body: 'A new attack technique is being used by fraudsters of cracking passwords/PINs (ATMs, POS machines, smart doors with keypad locks, etc.).' },
        { slotId: 'adv-8', date: 'August 29, 2022', title: 'Fraudsters sending fake job offer SMSs to perpetrate cybercrime', body: 'A new trend in financial cyber fraud has been observed where fraudsters send fake job offer SMSs to perpetrate cybercrime.' },
        { slotId: 'adv-9', date: 'August 30, 2022', title: 'Cybercriminals using malicious browser extensions to perpetrate cybercrime', body: 'A large number of users have started installing browser extensions, and many such extensions are malicious.' },
        { slotId: 'adv-10', date: 'August 30, 2022', title: 'Cybercriminals using fake social media verification badges to steal credentials', body: 'Various social media platforms offer verification badges as a credibility indicator, which fraudsters now imitate.' },
        { slotId: 'adv-11', date: 'August 31, 2022', title: 'Cybercriminals using caller ID spoofing to perpetrate cybercrime', body: 'Caller ID spoofing is when a caller deliberately falsifies the information transmitted to your caller ID display to disguise their identity.' },
        { slotId: 'adv-12', date: 'July 06, 2022', title: 'Fraudsters using Army personnel details to perpetrate financial cyber frauds', body: 'As per analysis of recent complaints reported on NCRP, a new trend has been observed where fraudsters impersonate Army personnel.' },
        { slotId: 'adv-13', date: 'May 10, 2022', title: 'Fake SMSs related to unpaid electricity bills to dupe citizens', body: 'Smishing — cybercriminals send text messages pretending to be from trusted sources to get targets to click on links that install malware.' },
        { slotId: 'adv-14', date: 'April 26, 2022', title: 'Cybercriminals tampering with QR codes to defraud citizens', body: 'Cybercriminals are tampering with Quick Response (QR) codes to redirect victims to malicious sites that steal login and financial information.' },
        { slotId: 'adv-15', date: 'April 22, 2022', title: 'Cybercriminals perpetrating eavesdropping attacks to steal sensitive data', body: 'Eavesdropping attacks happen when cybercriminals intercept, delete, or modify network traffic travelling over computers.' },
        { slotId: 'adv-16', date: 'April 21, 2022', title: 'Banking Trojans (malware) stealing confidential information to defraud citizens', body: 'Banking Trojans silently harvest credentials and confidential information from infected devices to defraud citizens.' },
        { slotId: 'adv-17', date: 'March 21, 2022', title: 'Cybercriminals using fake customer care numbers / helplines to defraud citizens', body: 'Search engines and social media are the go-to places for most of us when we want to find the customer care number of a bank or merchant.' },
        { slotId: 'adv-18', date: 'February 02, 2022', title: 'Malicious executable files distributed during video conferences (VCs)', body: 'The Covid-19 pandemic created a massive surge in the use of video conferencing platforms, which has raised understandable security concerns.' },
        { slotId: 'adv-19', date: 'August 05, 2021', title: 'Cybercriminals defrauding citizens going on holiday as travel restrictions ease', body: 'Inheritance fraud is when you are told that someone rich has died and you are in line to receive a huge inheritance.' },
        { slotId: 'adv-20', date: 'July 16, 2021', title: 'Cybercriminals committing business partnership scams to defraud citizens', body: 'As per open-source analysis, an email message is being circulated which offers a large sum of money to the recipient of the email.' }
      ];

export const AWARENESS_DOCS: LinkDoc[] = [
        { title: 'Raju and 40 thieves — RBI Ombudsman Mumbai II (mobile landscape)', url: 'https://cybercrime.gov.in/pdf/Raju_and_40_thieves_RBI_Ombudsman_Mumbai_II_Mobile_landscape.pdf', note: 'Disclaimer: the booklet is a Reserve Bank of India customer awareness initiative. I4C (MHA) does not provide any warranties regarding information contained herein, and does not endorse any commercial product or service referenced.' },
        { title: 'Cyber Hygiene for cyber space (English)', url: 'https://cybercrime.gov.in/pdf/Final_English_Manual_Basic.pdf', note: '' },
        { title: 'Cyber Hygiene for cyber space (Hindi)', url: 'https://cybercrime.gov.in/pdf/Final_Hindi_Manual_Basic.pdf', note: '' },
        { title: 'Financial Fraud', url: 'https://cybercrime.gov.in/pdf/Financial%20Fraud%20Brochures%20final.pdf', note: '' },
        { title: 'Job Fraud', url: 'https://cybercrime.gov.in/pdf/Job%20Fraud%20Brochure%20Final.pdf', note: '' },
        { title: 'Matrimonial fraud', url: 'https://cybercrime.gov.in/pdf/Matrimonial%20fraud%20brochure%20final.pdf', note: '' },
        { title: 'Safe Use of Social Media Platform', url: 'https://cybercrime.gov.in/pdf/Safe%20Use%20of%20social%20Media%20Platform%20Brochure%20final.pdf', note: '' },
        { title: 'Cyber Crime Awareness Booklet on Cyber Security Awareness', url: 'https://cybercrime.gov.in/pdf/Cyber Security Awareness Booklet for Citizens.pdf', note: '' }
      ];

export const AWARENESS_IMAGES: string[] = [
        'https://cybercrime.gov.in/images/awareness/cautious-fakeapps.jpg',
        'https://cybercrime.gov.in/images/awareness/change-password.jpg',
        'https://cybercrime.gov.in/images/awareness/CYBER SAFE DURING THE PANDEMIC.jpg',
        'https://cybercrime.gov.in/images/awareness/Cyber--safety-mool.jpg',
        'https://cybercrime.gov.in/images/awareness/KYC alart.jpg',
        'https://cybercrime.gov.in/images/awareness/OTP-fraud.jpg',
        'https://cybercrime.gov.in/images/awareness/Lottery Scam-mail.jpg',
        'https://cybercrime.gov.in/images/awareness/fake friend Request-2.jpg',
        'https://cybercrime.gov.in/images/awareness/internet safety tips-01.jpg',
        'https://cybercrime.gov.in/images/awareness/MODUS OPERANDI-01b.jpg',
        'https://cybercrime.gov.in/images/awareness/MODUS OPERANDI-06-kyc.jpg',
        'https://cybercrime.gov.in/images/awareness/MODUS OPERANDI-09-online job.jpg',
        'https://cybercrime.gov.in/images/awareness/MODUS OPERANDI-15Customer Care Fraud.jpg',
        'https://cybercrime.gov.in/images/awareness/MODUS OPERANDI-16-online shopping fraud.jpg',
        'https://cybercrime.gov.in/images/awareness/Video-call-Alart.jpg'
      ];

export const TRAININGS: LinkDoc[] = [
        { title: 'cytrain.ncrb.gov.in (NCRP Portal)', url: 'https://cytrain.ncrb.gov.in/' },
        { title: 'isea.gov.in (Information Security Education & Awareness portal)', url: 'https://isea.gov.in/' },
        { title: 'igotkarmayogi.gov.in (Mission Karmayogi portal)', url: 'https://igotkarmayogi.gov.in/' },
        { title: 'elibrary.svpnpa.gov.in \u2014 accessible only for IPS Officers', url: 'https://elibrary.svpnpa.gov.in/user#/home' },
        { title: 'Chief Information Security Officer (CISO)\u2019s Training Program On Cyber Security (May 8\u201312, 2023)', url: 'https://cybercrime.gov.in/UploadMedia/BRIEF OF CISO TRAINING.pdf' }
      ];

export const AI_STATS: AiStat[] = [
        { value: '4,168', label: 'Complaints with an identified AI element', note: 'NCRP, Jan–Aug 2026', tone: 'primary', glyph: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5' },
        { value: '31%', label: 'Share of financial-fraud complaints', note: 'Up from 9% in 2025', tone: 'information', glyph: 'M4 19V5M4 19h16M8 16V9M12 16v-4M16 16v-7' },
        { value: '₹742 Cr', label: 'Amount at risk in AI-linked cases', note: '₹118 Cr held or reversed', tone: 'error', glyph: 'M12 3v18M8 7h5.5a3 3 0 010 6H8m0 0h8' },
        { value: '6.4 hrs', label: 'Median first contact to transfer', note: 'Voice-cloning cases: 40 min', tone: 'error', glyph: 'M12 7v5l3 2M12 21a9 9 0 100-18 9 9 0 000 18z' }
      ];

export const AI_RECENT: AiCase[] = [
        { title: 'Deepfake call impersonating a bank official', meta: 'Maharashtra · 2 hours ago', amount: '₹4.2 L', status: 'Under review', tone: 'error', glyph: 'M15 10l4.5-2.5v9L15 14M3 7h12v10H3z' },
        { title: 'Cloned voice of a family member', meta: 'Delhi · 5 hours ago', amount: '₹85,000', status: 'Funds held', tone: 'primary', glyph: 'M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zM5 11a7 7 0 0014 0M12 18v3' },
        { title: 'AI-generated trading advisory group', meta: 'Karnataka · yesterday', amount: '₹12.6 L', status: 'FIR filed', tone: 'error', glyph: 'M4 19V5M4 19h16M7 15l4-5 3 3 4-6' },
        { title: 'Synthetic KYC used to open a mule account', meta: 'Gujarat · 2 days ago', amount: '₹3.1 L', status: 'Account frozen', tone: 'information', glyph: 'M12 11a4 4 0 100-8 4 4 0 000 8zM4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1' }
      ];

export const AI_TREND_RAW: [string, number, number][] = [
        ['Sep', 412, 35], ['Oct', 468, 40], ['Nov', 503, 43], ['Dec', 590, 50],
        ['Jan', 644, 55], ['Feb', 712, 60], ['Mar', 690, 58], ['Apr', 805, 68],
        ['May', 884, 75], ['Jun', 932, 79], ['Jul', 1015, 86], ['Aug', 1180, 100]
      ];

export const AI_MODES: AiMode[] = [
        { n: '01', title: 'Deepfake video-call impersonation', share: '26%',
          body: 'A fraudster joins a video call as a senior officer, a company executive or a relative using a real-time face swap, then presses for an immediate transfer described as confidential.',
          signs: ['Lip movement lags the audio, and blinking is irregular.', 'The caller avoids turning their head or passing a hand across the face.', 'The request is urgent, confidential and must bypass the usual approval.'] },
        { n: '02', title: 'Voice cloning for distress calls', share: '21%',
          body: 'A voice cloned from a few seconds of social-media audio calls a parent or spouse claiming an accident, an arrest or a hospital emergency, and asks for money to a new account.',
          signs: ['The call arrives from an unfamiliar number.', 'The caller refuses to be called back on the number you already have.', 'Background noise is absent or loops unnaturally.'] },
        { n: '03', title: 'AI-generated investment advisories', share: '18%',
          body: 'Deepfake videos of public figures and bank officials endorse a trading application or a closed messaging group, where synthetic profit screenshots sustain the deposits.',
          signs: ['Assured or fixed daily returns.', 'The application is shared as a file rather than through an official store.', 'Withdrawals require a further "tax" or "unlock" payment.'] },
        { n: '04', title: 'Synthetic identity and KYC forgery', share: '15%',
          body: 'Generated faces and forged identity documents are used to clear liveness checks and open mule accounts, which then receive the proceeds of unrelated frauds.',
          signs: ['Accounts opened remotely with newly issued documents.', 'The same face structure recurs across unrelated applications.', 'High-value transfers within days of opening.'] },
        { n: '05', title: 'AI chat companions and task scams', share: '12%',
          body: 'A language model sustains weeks of romance or part-time-work conversation at scale before the victim is moved to an investment or task-based payment platform.',
          signs: ['Replies are instant, fluent and never contradictory.', 'Voice or video contact is always deferred.', 'Small early payouts precede a large deposit request.'] },
        { n: '06', title: 'Machine-written phishing at scale', share: '8%',
          body: 'Fluent regional-language mails and messages impersonate banks, courier services, electricity boards and law-enforcement agencies, without the language errors that once gave them away.',
          signs: ['Correct grammar but a mismatched sender domain.', 'A link shortener or a look-alike domain.', 'A deadline measured in hours.'] }
      ];

export const AI_STEPS: Numbered[] = [
        { n: '01', title: 'Stop the clock', body: 'Any request that combines urgency, secrecy and payment is treated as fraud until proven otherwise, whoever appears on the screen.' },
        { n: '02', title: 'Verify out of band', body: 'End the call and reach the person on the number, extension or account you already held. Ask something only they would know.' },
        { n: '03', title: 'Report within the golden hour', body: 'Call 1930 or file on this portal immediately — funds can be held only before they are layered across mule accounts.' }
      ];

export const VOL_SECTIONS: { n: string; tone: TileTone; glyph: string; body: string }[] = [
        { n: '01', tone: 'information', glyph: 'M12 21s7-4.3 7-10V6l-7-3-7 3v5c0 5.7 7 10 7 10z', body: 'The Indian Cyber Crime Coordination Centre (I4C) has been established under the Ministry of Home Affairs to act as a nodal point at national level in the fight against cyber crime. It provides a platform to deal with cyber crimes in a coordinated and comprehensive manner, and aims to create an ecosystem that brings together academia, industry, the public and government in the prevention, detection, investigation and prosecution of cyber crimes.' },
        { n: '02', tone: 'primary', glyph: 'M17 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9.5 7a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0zM22 20v-2a4 4 0 00-3-3.87M16 3.13A4 4 0 0119 7', body: 'I4C has envisaged the Cyber Crime Volunteers Program to bring together citizens with a passion to serve the nation on a single platform, and contribute to the fight against cyber crime in the country.' },
        { n: '03', tone: 'error', glyph: 'M4 21V4h9l-1 3h7l-1.5 5L19 17H4', body: 'Good Samaritans are welcome to register as Cyber Crime Volunteers in the role of Unlawful Content Flaggers, facilitating law enforcement agencies in identifying, reporting and removing illegal or unlawful online content.' },
        { n: '04', tone: 'primary', glyph: 'M12 5v14M5 12h14', body: 'Individuals willing to volunteer in any other area that can help in fighting cyber crime are also welcome. Applications are received directly by the State Nodal officer, who will contact applicants on an as-needed basis.' }
      ];

export const VOLUNTEER_TERMS: string[] = [
        'This is purely a volunteer program and volunteers shall not use it for any commercial gain.',
        'Volunteers shall not be entitled to any monetary benefits, identity cards or designations, at present or in future.',
        'Volunteers shall not issue any public statement about their association with this program.',
        'Volunteers are strictly prohibited from using the name of the Ministry of Home Affairs, or claiming an association with it, on any social media or public platform.',
        'Volunteers are strictly prohibited from creating a social media account in the name of this program, issuing statements about it, pursuing discussion, sharing their work or expressing opinions on public platforms on its behalf.',
        'Volunteers shall maintain strict confidentiality of tasks assigned or carried out as part of this program.',
        'Volunteers shall not share any information, logo or slogan relating to this program on social media or public platforms.',
        'Volunteers shall furnish true and correct personal information.',
        'Volunteers shall work within the Indian legal framework and the rules made thereunder.',
        'Volunteers shall sign a declaration accepting these terms. Any violation results in de-registration, and the State Nodal Officer reserves the right to take legal action under the provisions of law.'
      ];

export const VOLUNTEER_STEPS: Numbered[] = [
        { n: 'i', text: 'Any citizen of India may register as a Cyber Volunteer.' },
        { n: 'ii', text: 'Register on the National Cyber Crime Reporting Portal to contribute as a volunteer.' },
        { n: 'iii', text: 'Create a login ID. State or UT of residence and mobile number are mandatory. Enter the OTP received on your mobile and submit.' },
        { n: 'iv', text: 'Complete Registration Step 1 — user volunteer profile details — and upload your resume, ID proof, address proof and passport-size photograph, then select the type of volunteership.' },
        { n: 'v', text: 'In Registration Step 2, state your reason for becoming a Cyber Volunteer along with other details and skill set.' },
        { n: 'vi', text: 'Save and continue to reach Preview and Final Submit.' },
        { n: 'vii', text: 'Recheck all details in Preview, then click Final Submit.' },
        { n: 'viii', text: 'Unlawful Content Flaggers may begin reporting immediately after final submit — no prior verification is required.' },
        { n: 'ix', text: 'Cyber Awareness Promoters and Cyber Experts undergo prior KYC verification.' },
        { n: 'x', text: 'Check the status of your registration under View Profile.' }
      ];

export const VOLUNTEER_ROLES: { title: string; body: string; kyc: string; tone: TileTone }[] = [
        { title: 'Unlawful Content Flagger', body: 'Report unlawful content noticed on the internet, social media platforms, websites or email.', kyc: 'No prior KYC required', tone: 'primary' },
        { title: 'Cyber Awareness Promoter', body: 'Spread cyber safety awareness in your community, school or workplace.', kyc: 'Prior KYC verification', tone: 'error' },
        { title: 'Cyber Expert', body: 'Contribute technical skills to assist law enforcement in analysis and investigation.', kyc: 'Prior KYC verification', tone: 'error' }
      ];

export const UNLAWFUL_CATS: Numbered[] = [
        { n: 'i', text: 'Against the sovereignty and integrity of India' },
        { n: 'ii', text: 'Against the defence of India' },
        { n: 'iii', text: 'Against the security of the State' },
        { n: 'iv', text: 'Against friendly relations with foreign States' },
        { n: 'v', text: 'Content aimed at disturbing public order' },
        { n: 'vi', text: 'Disturbing communal harmony' },
        { n: 'vii', text: 'Child sexual abuse material' }
      ];

export const LOGIN_NOTES: string[] = [
        'Sign in with the mobile number registered on your volunteer profile.',
        'A one-time password is sent to that number each time you log in.',
        'Your State Nodal Officer manages access for your region.'
      ];

export const TRACK_STAGES: { n: string; title: string; sub: string; pill: string; tone: TileTone }[] = [
        { n: '1', title: 'Complaint registered', sub: 'Acknowledgement number issued', pill: 'Instant', tone: 'primary' },
        { n: '2', title: 'Under review', sub: 'Assigned to the concerned police unit', pill: '3–7 days', tone: 'error' },
        { n: '3', title: 'Action taken', sub: 'Outcome recorded against the complaint', pill: 'Varies', tone: 'neutral' }
      ];

export const TRACK_NEEDS: string[] = [
        'The 14-digit acknowledgement number from your receipt.',
        'Access to the mobile number registered on the complaint.',
        'Status updates are also sent by SMS as the case moves.'
      ];

export const SUSPECT_STATES: string[] = ['ANDAMAN & NICOBAR','ANDHRA PRADESH','ARUNACHAL PRADESH','ASSAM','BIHAR','CHANDIGARH','CHHATTISGARH','DELHI','GOA','GUJARAT','HARYANA','HIMACHAL PRADESH','JAMMU & KASHMIR','JHARKHAND','KARNATAKA','KERALA','LADAKH','LAKSHADWEEP','MADHYA PRADESH','MAHARASHTRA','MANIPUR','MEGHALAYA','MIZORAM','NAGALAND','ODISHA','PUDUCHERRY','PUNJAB','RAJASTHAN','SIKKIM','TAMIL NADU','TELANGANA','TRIPURA','UTTAR PRADESH','UTTARAKHAND','WEST BENGAL'];

export const AI_PROMPTS: string[] = [
        'I think I was scammed — what do I do first?',
        'How do I spot a deepfake video call?',
        'What documents do I need to file a complaint?',
        'How do I check the status of my complaint?'
      ];

export const REPORT_TYPES: ReportType[] = [
        { title: 'Crimes against women & children', body: 'Online harassment, obscene content, child sexual abuse material and related offences.', optionA: 'Report anonymously', optionB: 'Report & track', tone: 'error', glyph: 'M12 3l7 3v5.5c0 4.3-2.9 7.9-7 9.5-4.1-1.6-7-5.2-7-9.5V6l7-3z' },
        { title: 'Financial fraud', body: 'UPI and card fraud, fake investment schemes, loan apps and unauthorised transactions.', optionA: 'Report & track', optionB: 'Helpline 1930', tone: 'information', glyph: 'M3 7h18v10H3zM3 11h18M7 15h3' },
        { title: 'Other cyber crime', body: 'Hacking, data breach, ransomware, identity theft, impersonation and online threats.', optionA: 'Report & track', optionB: 'Report suspect', tone: 'primary', glyph: 'M12 2l3 4h4l-2 4 2 4h-4l-3 4-3-4H5l2-4-2-4h4z' }
      ];

export const PLATFORMS_RAW: Omit<Platform, "slotId">[] = [
        { initials: 'FB', name: 'Facebook', body: 'Report posts, profiles, pages and groups that violate community standards.', url: 'https://www.facebook.com/help/1380418588640631' },
        { initials: 'IG', name: 'Instagram', body: 'Report accounts, posts, reels, stories and direct messages.', url: 'https://help.instagram.com/165828726894770' },
        { initials: 'X', name: 'X (Twitter)', body: 'Report posts and accounts for abuse, impersonation or private information.', url: 'https://help.x.com/en/rules-and-policies/x-report-violation' },
        { initials: 'YT', name: 'YouTube', body: 'Flag videos, channels, comments and playlists for review.', url: 'https://support.google.com/youtube/answer/2802027' },
        { initials: 'WA', name: 'WhatsApp', body: 'Report and block contacts, groups and business accounts.', url: 'https://faq.whatsapp.com/1142481766359885' },
        { initials: 'TG', name: 'Telegram', body: 'Report channels, groups, bots and users to platform moderation.', url: 'https://telegram.org/faq#q-there-39s-illegal-content-on-telegram-how-do-i-take-it-down' }
      ];

export const PLATFORMS: Platform[] = PLATFORMS_RAW.map((p) => ({
  ...p,
  slotId: 'plat-' + p.initials.toLowerCase(),
}));

export const AI_TREND = AI_TREND_RAW.map(([month, value, h], i) => ({
  month,
  value,
  h: h + '%',
  // The peak month is called out in error; every other bar is the brand primary.
  tone: (i === AI_TREND_RAW.length - 1 ? 'error' : 'primary') satisfies Tone as 'error' | 'primary',
}));

