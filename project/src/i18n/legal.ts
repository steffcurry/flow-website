// Terms of Service and Privacy Policy, EN + GR.
// DRAFT: Coreflow Automation is not a registered company yet. Everything in [brackets] is a placeholder that
// Giannis fills in, and the whole text must be checked (ideally by a lawyer) before anyone relies on it.
// The privacy text describes what the site's code actually does (forms -> our automation server, the voice
// demo -> Vapi, Turnstile on /form, language + calculator records in localStorage). Keep it in step with the code.

export type LegalBlock = string | { list: string[] };
export type LegalSection = { h: string; body: LegalBlock[] };
export type LegalDoc = { title: string; metaTitle: string; version: string; intro: string; sections: LegalSection[] };
type LegalLang = { draft: string; privacy: LegalDoc; terms: LegalDoc };

export const legalT: Record<'en' | 'gr', LegalLang> = {
  en: {
    draft:
      'Draft, not in force yet. Coreflow Automation is not a registered company yet. Everything in [brackets] still has to be filled in, and the whole text checked, before anyone relies on it.',
    privacy: {
      title: 'Privacy Policy',
      metaTitle: 'Privacy Policy | Coreflow Automation',
      version: 'Draft of 4 December 2026',
      intro:
        'This page explains what personal data Coreflow Automation collects through this website, why, where it goes, how long we keep it, and what you can ask us to do with it.',
      sections: [
        {
          h: '1. Who is responsible for your data',
          body: [
            'The business responsible for your data (the "controller") is [legal entity name] ("Coreflow Automation", "we"), [registered address], VAT number [VAT number], email [contact email].',
          ],
        },
        {
          h: '2. What we collect, and why',
          body: [
            'We only collect what you type into a form, send us, or say in the voice demo:',
            {
              list: [
                'Email box on the home page: your email address, so we can contact you about a free audit.',
                'Audit request form (/audit): your name, business name, industry, phone number and, if you add it, your email, so we can arrange the free audit call.',
                'Savings calculator (/roi): your first and last name, email, phone and company, plus your answers (working hours, hourly cost, tasks) and the result, so we can follow up on your result.',
                'Voice demo (/demo): your name, business name, phone, email and industry, so we can follow up after the demo. If you start the call, see section 6.',
                'Client questionnaire (/form): your business name and your answers about how your business works, so we can design your system. This form also runs Cloudflare\'s anti-spam check (Turnstile).',
                'Template requests (/templates): your email and the template you chose, so we can create a PayPal invoice and send you the template.',
                'Messages you send us on Instagram or by email: whatever you write, so we can reply.',
              ],
            },
          ],
        },
        {
          h: '3. If we contacted you first',
          body: [
            'Sometimes we contact businesses that have not contacted us. For that we use business contact details that are public (Google Maps, business websites, public directories) or that you gave us when we met in person: business name, business phone or email, city, industry and, where public, the owner\'s name. We use them only to offer our services to the business.',
            'Our legal basis is our legitimate interest in offering our services to businesses (GDPR Article 6(1)(f)). You can object at any time: reply "stop" or email [contact email], and we will stop and delete your details, keeping only a note not to contact you again.',
          ],
        },
        {
          h: '4. Our legal basis',
          body: [
            {
              list: [
                'Replying to you and preparing a proposal: you asked us to (steps before a contract, GDPR Article 6(1)(b)), and our legitimate interest in answering enquiries (Article 6(1)(f)).',
                'Doing the work for clients: our contract (Article 6(1)(b)).',
                'The voice demo: your consent, which you give by starting the call and withdraw by ending it (Article 6(1)(a)).',
                'Security checks and server logs: our legitimate interest in keeping the site safe (Article 6(1)(f)).',
                'Invoices and accounting records: the law requires them (Article 6(1)(c)).',
              ],
            },
            'We will not send you marketing emails unless you agree to them first, and every such email lets you stop them.',
          ],
        },
        {
          h: '5. Where your data goes',
          body: [
            'The forms send your answers over an encrypted connection (HTTPS) straight to our own automation server, which we rent from Hostinger [server location, e.g. EU, to confirm]. From there it is saved in [our client list, e.g. Notion, to confirm] and we get a notification [by email or Discord, to confirm].',
            'We do not sell your data or share it for advertising. These companies help us run the site and our services, and receive data only for that:',
            {
              list: [
                'Cloudflare: hosts this website and runs the anti-spam check on /form.',
                'Hostinger: rents us the server that receives the forms.',
                'Vapi, and the speech and AI services it uses [list them, to confirm]: run the voice demo.',
                'Meta (Instagram): if you message us there.',
                'PayPal: if you buy a template.',
                '[Email provider, to confirm]: if you email us.',
                '[Client list provider, e.g. Notion, to confirm].',
              ],
            },
            'Some of these companies are based outside the EU, for example in the USA. When your data leaves the EU, it is protected by the EU-US Data Privacy Framework or by the European Commission\'s standard contractual clauses [confirm for each provider].',
          ],
        },
        {
          h: '6. The voice demo',
          body: [
            'When you start a demo call, your browser sends your voice to Vapi. Speech and AI services turn it into text, write the assistant\'s replies and speak them back to you.',
            '[Whether calls are recorded or transcripts are kept, and for how long: check the Vapi settings and fill in here.]',
            'Please do not share health details or other sensitive information in the demo. It is a demonstration, not a real booking line.',
          ],
        },
        {
          h: '7. How long we keep it',
          body: [
            {
              list: [
                'Enquiries, audit requests and calculator results: [12 months] after our last contact, unless you become a client.',
                'Client project data: while we work together and [6 months] after, unless the client asks us to delete it sooner.',
                'Invoices and accounting records: as long as Greek tax law requires [period to confirm].',
                'Demo call recordings or transcripts: [30 days, to confirm].',
                'Business contact details used for outreach: until you object, and at most [12 months] after our last contact. After an objection we keep only a do-not-contact note.',
              ],
            },
          ],
        },
        {
          h: '8. Your rights',
          body: [
            'You can ask us to:',
            {
              list: [
                'show you the data we hold about you and give you a copy',
                'correct it',
                'delete it',
                'limit how we use it',
                'send it to you or to another company in a common file format',
                'stop using it for direct marketing (we always will)',
                'stop using it where we rely on our legitimate interest, unless the law allows us to continue',
              ],
            },
            'If you gave your consent, you can withdraw it at any time. That does not affect what we did before.',
            'Email [contact email]. We reply within one month. We may first ask you to confirm who you are.',
            'You can also complain to the Hellenic Data Protection Authority (www.dpa.gr).',
          ],
        },
        {
          h: '9. Cookies and data stored in your browser',
          body: [
            {
              list: [
                'This site does not use advertising or analytics cookies. [If Cloudflare Web Analytics is switched on in our Cloudflare account, it counts visits without cookies: confirm.]',
                'It saves your language choice (English or Greek) in your browser.',
                'The savings calculator saves a short record in your browser (the contact details you entered) so the same results are not sent twice. Clearing your browser data for this site removes it.',
                'The anti-spam check on /form is run by Cloudflare under its own privacy policy.',
              ],
            },
          ],
        },
        {
          h: '10. Security',
          body: [
            'Everything you send through this site travels encrypted (HTTPS). Only [the people who run Coreflow Automation] can access the server and the client list. No system is completely secure. If a breach puts your data at risk, we will tell you and the authority as the law requires.',
          ],
        },
        {
          h: '11. Children',
          body: ['Our services are for businesses. This site is not meant for children under 16, and we do not knowingly collect their data.'],
        },
        {
          h: '12. Changes to this policy',
          body: ['When we change this policy, we update this page and the date at the top. If a change matters to you as a client, we will tell you directly.'],
        },
        {
          h: '13. Contact',
          body: ['[Legal entity name], [registered address], [contact email].'],
        },
      ],
    },
    terms: {
      title: 'Terms of Service',
      metaTitle: 'Terms of Service | Coreflow Automation',
      version: 'Draft of 4 December 2026',
      intro:
        'These terms apply when you use this website or work with Coreflow Automation. They are written in plain language. If a signed proposal says something different, the proposal applies.',
      sections: [
        {
          h: '1. Who we are',
          body: ['Coreflow Automation is run by [legal entity name], [registered address], VAT number [VAT number]. Email: [contact email].'],
        },
        {
          h: '2. Who these terms are for',
          body: [
            'Our services are for businesses and professionals, not for consumers.',
            'This website gives general information. Nothing on it is a binding offer until we agree a written proposal.',
          ],
        },
        {
          h: '3. Using this website',
          body: [
            {
              list: [
                'Use the forms honestly: no spam, no false details, no harmful content.',
                'The voice demo is for trying our assistant. Do not use it for real bookings or emergencies, and do not share sensitive personal details in it.',
                'The savings calculator and the examples show estimates based on your inputs or on typical cases. They are not a promise of results.',
                'Do not try to break, overload or copy the site or the demo.',
              ],
            },
          ],
        },
        {
          h: '4. How working with us works',
          body: [
            {
              list: [
                'We start with a free call to understand your business. It does not commit you to anything.',
                'If you want to go ahead, we send a written proposal: what we build, the price, the timing and what we need from you.',
                'The proposal and these terms together are our agreement. Changes to the scope are agreed in writing (email is fine).',
              ],
            },
          ],
        },
        {
          h: '5. Prices and payment',
          body: [
            {
              list: [
                'Prices on this site are starting prices. Your price is the one in your proposal.',
                'Usually there is a one-time setup fee and a monthly fee. [How VAT applies.]',
                'Invoices are due within [14] days. If a payment is more than [30] days late, we may pause the service after telling you in writing.',
              ],
            },
          ],
        },
        {
          h: '6. Monthly plans and cancelling',
          body: [
            {
              list: [
                'Monthly plans run month to month unless your proposal says otherwise.',
                'You can cancel by email with [30] days\' notice.',
                'When you cancel, we give you a copy of your data and settings in a common format and switch the system off [on the agreed date].',
              ],
            },
          ],
        },
        {
          h: '7. What we need from you',
          body: [
            {
              list: [
                'Accurate information and timely access to the accounts and tools we need.',
                'Using the system lawfully: for example, telling callers they are speaking with an AI assistant and, if calls are recorded, that they are recorded.',
                'Your own content, such as prices, opening hours and answers. Check what the assistant says about your business before it goes live.',
              ],
            },
          ],
        },
        {
          h: '8. Other companies\' services',
          body: [
            'Our systems run on other companies\' services (phone lines, AI models, hosting, messaging apps). Their terms and prices also apply. If one of them changes or has an outage, we will help you fix or replace it, but we do not control them.',
          ],
        },
        {
          h: '9. What AI can and cannot do',
          body: [
            'AI assistants can misunderstand people or make mistakes. We set them up with limits and a way to reach a person, and we test them before they go live. Check anything important, such as bookings or prices. The assistant does not give medical, legal or financial advice.',
          ],
        },
        {
          h: '10. Your customers\' data',
          body: [
            'When our systems handle your customers\' personal data, we do so only on your instructions, as your processor under the GDPR. Before we start, we sign a data processing agreement with you [template to be prepared]. How we handle the data of people who use this website is explained in our Privacy Policy.',
          ],
        },
        {
          h: '11. Who owns what',
          body: [
            {
              list: [
                'Your data and your content stay yours.',
                'Our own tools, templates and know-how stay ours.',
                'You may use the system we build for your business [while your plan is active / after full payment: to decide].',
              ],
            },
          ],
        },
        {
          h: '12. Confidentiality',
          body: ['We keep your business information confidential, and we ask the same of you for our prices and methods. This does not apply to information that is already public.'],
        },
        {
          h: '13. Our responsibility',
          body: [
            {
              list: [
                'We do the work with care and skill, and we fix faults we caused at no extra cost.',
                'We cannot guarantee specific results, such as a number of bookings or savings.',
                'Our total liability under an agreement is limited to [the fees you paid in the last 3 months], except where the law does not allow a limit.',
              ],
            },
          ],
        },
        {
          h: '14. Ending the agreement',
          body: [
            'Either side can end the agreement straight away if the other seriously breaks it and does not fix it within [14] days of being told. When it ends, we return or delete your data as agreed.',
          ],
        },
        {
          h: '15. Changes to these terms',
          body: ['We may update these terms. The date at the top shows the current version. For active clients, changes apply from the next billing month after we tell you.'],
        },
        {
          h: '16. Law and disputes',
          body: ['Greek law applies. We will first try to solve any disagreement by talking. If that fails, the courts of [city] have jurisdiction.'],
        },
        {
          h: '17. Contact',
          body: ['[Legal entity name], [registered address], [contact email].'],
        },
      ],
    },
  },

  gr: {
    draft:
      'Προσχέδιο, δεν ισχύει ακόμη. Η Coreflow Automation δεν είναι ακόμη εγγεγραμμένη εταιρεία. Ό,τι είναι σε [αγκύλες] πρέπει να συμπληρωθεί και όλο το κείμενο να ελεγχθεί, πριν βασιστεί κανείς σε αυτό.',
    privacy: {
      title: 'Πολιτική Απορρήτου',
      metaTitle: 'Πολιτική Απορρήτου | Coreflow Automation',
      version: 'Προσχέδιο της 4ης Δεκεμβρίου 2026',
      intro:
        'Αυτή η σελίδα εξηγεί ποια προσωπικά δεδομένα συλλέγει η Coreflow Automation μέσω αυτού του ιστότοπου, γιατί, πού καταλήγουν, πόσο καιρό τα κρατάμε και τι μπορείτε να μας ζητήσετε να κάνουμε με αυτά.',
      sections: [
        {
          h: '1. Ποιος είναι υπεύθυνος για τα δεδομένα σας',
          body: [
            'Υπεύθυνος επεξεργασίας είναι η [επωνυμία νομικού προσώπου] («Coreflow Automation», «εμείς»), [έδρα], ΑΦΜ [ΑΦΜ], email [email επικοινωνίας].',
          ],
        },
        {
          h: '2. Τι συλλέγουμε και γιατί',
          body: [
            'Συλλέγουμε μόνο ό,τι γράφετε σε μια φόρμα, μας στέλνετε ή λέτε στο φωνητικό demo:',
            {
              list: [
                'Πεδίο email στην αρχική σελίδα: το email σας, για να επικοινωνήσουμε μαζί σας για δωρεάν έλεγχο.',
                'Φόρμα δωρεάν ελέγχου (/audit): ονοματεπώνυμο, επωνυμία επιχείρησης, κλάδος, τηλέφωνο και, αν το προσθέσετε, email, για να κανονίσουμε την κλήση του δωρεάν ελέγχου.',
                'Υπολογιστής εξοικονόμησης (/roi): όνομα, επώνυμο, email, τηλέφωνο και επιχείρηση, μαζί με τις απαντήσεις σας (ώρες εργασίας, κόστος ανά ώρα, εργασίες) και το αποτέλεσμα, για να επικοινωνήσουμε μαζί σας για το αποτέλεσμα.',
                'Φωνητικό demo (/demo): ονοματεπώνυμο, επωνυμία επιχείρησης, τηλέφωνο, email και κλάδος, για να επικοινωνήσουμε μαζί σας μετά το demo. Αν ξεκινήσετε την κλήση, δείτε την ενότητα 6.',
                'Ερωτηματολόγιο πελάτη (/form): η επωνυμία της επιχείρησής σας και οι απαντήσεις σας για το πώς λειτουργεί, για να σχεδιάσουμε το σύστημά σας. Η φόρμα κάνει επίσης τον έλεγχο της Cloudflare κατά του spam (Turnstile).',
                'Αιτήματα για templates (/templates): το email σας και το template που επιλέξατε, για να εκδώσουμε τιμολόγιο PayPal και να σας στείλουμε το template.',
                'Μηνύματα που μας στέλνετε στο Instagram ή με email: ό,τι μας γράφετε, για να σας απαντήσουμε.',
              ],
            },
          ],
        },
        {
          h: '3. Αν επικοινωνήσαμε εμείς πρώτοι μαζί σας',
          body: [
            'Κάποιες φορές επικοινωνούμε με επιχειρήσεις που δεν μας έχουν αναζητήσει. Για αυτό χρησιμοποιούμε επαγγελματικά στοιχεία επικοινωνίας που είναι δημόσια (Google Maps, ιστότοποι επιχειρήσεων, δημόσιοι κατάλογοι) ή που μας δώσατε όταν συναντηθήκαμε: επωνυμία, επαγγελματικό τηλέφωνο ή email, πόλη, κλάδο και, όπου είναι δημόσιο, το όνομα του ιδιοκτήτη. Τα χρησιμοποιούμε μόνο για να παρουσιάσουμε τις υπηρεσίες μας στην επιχείρηση.',
            'Νομική βάση είναι το έννομο συμφέρον μας να προσφέρουμε τις υπηρεσίες μας σε επιχειρήσεις (άρθρο 6 παρ. 1 στ΄ ΓΚΠΔ). Μπορείτε να αντιταχθείτε οποιαδήποτε στιγμή: απαντήστε «διαγραφή» ή γράψτε στο [email επικοινωνίας] και θα σταματήσουμε και θα διαγράψουμε τα στοιχεία σας, κρατώντας μόνο μια σημείωση να μην επικοινωνήσουμε ξανά.',
          ],
        },
        {
          h: '4. Σε ποια νομική βάση',
          body: [
            {
              list: [
                'Απάντηση στο αίτημά σας και προσφορά: μας το ζητήσατε (ενέργειες πριν από σύμβαση, άρθρο 6 παρ. 1 β΄ ΓΚΠΔ) και έχουμε έννομο συμφέρον να απαντάμε σε αιτήματα (άρθρο 6 παρ. 1 στ΄).',
                'Η δουλειά για τους πελάτες μας: η σύμβασή μας (άρθρο 6 παρ. 1 β΄).',
                'Φωνητικό demo: η συγκατάθεσή σας, που τη δίνετε όταν ξεκινάτε την κλήση και την ανακαλείτε τερματίζοντάς την (άρθρο 6 παρ. 1 α΄).',
                'Έλεγχοι ασφαλείας και αρχεία καταγραφής του διακομιστή: το έννομο συμφέρον μας να προστατεύουμε τον ιστότοπο (άρθρο 6 παρ. 1 στ΄).',
                'Τιμολόγια και λογιστικά αρχεία: τα απαιτεί ο νόμος (άρθρο 6 παρ. 1 γ΄).',
              ],
            },
            'Δεν σας στέλνουμε διαφημιστικά email αν δεν συμφωνήσετε πρώτα, και κάθε τέτοιο email σάς δίνει τρόπο να τα σταματήσετε.',
          ],
        },
        {
          h: '5. Πού πηγαίνουν τα δεδομένα σας',
          body: [
            'Οι φόρμες στέλνουν τις απαντήσεις σας κρυπτογραφημένες (HTTPS) απευθείας στον δικό μας διακομιστή αυτοματισμών, που τον νοικιάζουμε από τη Hostinger [τοποθεσία διακομιστή, π.χ. ΕΕ, προς επιβεβαίωση]. Από εκεί αποθηκεύονται στη [λίστα πελατών μας, π.χ. Notion, προς επιβεβαίωση] και λαμβάνουμε ειδοποίηση [με email ή Discord, προς επιβεβαίωση].',
            'Δεν πουλάμε τα δεδομένα σας και δεν τα δίνουμε για διαφήμιση. Οι παρακάτω εταιρείες μάς βοηθούν να λειτουργούμε τον ιστότοπο και τις υπηρεσίες μας και λαμβάνουν δεδομένα μόνο για αυτόν τον σκοπό:',
            {
              list: [
                'Cloudflare: φιλοξενεί τον ιστότοπο και κάνει τον έλεγχο κατά του spam στο /form.',
                'Hostinger: μας νοικιάζει τον διακομιστή που δέχεται τις φόρμες.',
                'Vapi, και οι υπηρεσίες φωνής και AI που χρησιμοποιεί [ποιες, προς επιβεβαίωση]: λειτουργούν το φωνητικό demo.',
                'Meta (Instagram): αν μας στείλετε μήνυμα εκεί.',
                'PayPal: αν αγοράσετε template.',
                '[Πάροχος email, προς επιβεβαίωση]: αν μας στείλετε email.',
                '[Πάροχος λίστας πελατών, π.χ. Notion, προς επιβεβαίωση].',
              ],
            },
            'Κάποιες από αυτές τις εταιρείες έχουν έδρα εκτός ΕΕ, για παράδειγμα στις ΗΠΑ. Όταν τα δεδομένα σας φεύγουν από την ΕΕ, προστατεύονται από το Πλαίσιο Προστασίας Δεδομένων ΕΕ-ΗΠΑ ή από τις τυποποιημένες συμβατικές ρήτρες της Ευρωπαϊκής Επιτροπής [προς επιβεβαίωση για κάθε πάροχο].',
          ],
        },
        {
          h: '6. Το φωνητικό demo',
          body: [
            'Όταν ξεκινάτε μια κλήση demo, ο browser σας στέλνει τη φωνή σας στη Vapi. Υπηρεσίες φωνής και AI τη μετατρέπουν σε κείμενο, γράφουν τις απαντήσεις του βοηθού και σας τις εκφωνούν.',
            '[Αν οι κλήσεις ηχογραφούνται ή κρατιούνται απομαγνητοφωνήσεις, και για πόσο: ελέγξτε τις ρυθμίσεις της Vapi και συμπληρώστε εδώ.]',
            'Μην αναφέρετε στοιχεία υγείας ή άλλα ευαίσθητα στοιχεία στο demo. Είναι επίδειξη, όχι πραγματική γραμμή κρατήσεων.',
          ],
        },
        {
          h: '7. Πόσο καιρό τα κρατάμε',
          body: [
            {
              list: [
                'Αιτήματα, αιτήσεις ελέγχου και αποτελέσματα του υπολογιστή: [12 μήνες] από την τελευταία μας επικοινωνία, εκτός αν γίνετε πελάτης.',
                'Δεδομένα έργων πελατών: όσο συνεργαζόμαστε και [6 μήνες] μετά, εκτός αν ο πελάτης ζητήσει νωρίτερα διαγραφή.',
                'Τιμολόγια και λογιστικά αρχεία: όσο απαιτεί η ελληνική φορολογική νομοθεσία [διάστημα προς επιβεβαίωση].',
                'Ηχογραφήσεις ή απομαγνητοφωνήσεις του demo: [30 ημέρες, προς επιβεβαίωση].',
                'Επαγγελματικά στοιχεία επικοινωνίας, αν σας προσεγγίσαμε εμείς: μέχρι να αντιταχθείτε και το πολύ [12 μήνες] από την τελευταία επικοινωνία. Μετά από εναντίωση κρατάμε μόνο σημείωση να μην επικοινωνήσουμε ξανά.',
              ],
            },
          ],
        },
        {
          h: '8. Τα δικαιώματά σας',
          body: [
            'Μπορείτε να μας ζητήσετε:',
            {
              list: [
                'να δείτε ποια δεδομένα σας έχουμε και να πάρετε αντίγραφο',
                'να τα διορθώσουμε',
                'να τα διαγράψουμε',
                'να περιορίσουμε τη χρήση τους',
                'να τα στείλουμε σε εσάς ή σε άλλη εταιρεία σε κοινή μορφή αρχείου',
                'να σταματήσουμε να τα χρησιμοποιούμε για απευθείας προώθηση (θα το κάνουμε πάντα)',
                'να σταματήσουμε να τα χρησιμοποιούμε όπου βασιζόμαστε στο έννομο συμφέρον μας, εκτός αν ο νόμος μάς επιτρέπει να συνεχίσουμε',
              ],
            },
            'Αν δώσατε συγκατάθεση, μπορείτε να την ανακαλέσετε οποιαδήποτε στιγμή. Αυτό δεν επηρεάζει ό,τι έγινε πριν.',
            'Γράψτε μας στο [email επικοινωνίας]. Απαντάμε μέσα σε έναν μήνα. Μπορεί πρώτα να σας ζητήσουμε να επιβεβαιώσετε την ταυτότητά σας.',
            'Μπορείτε επίσης να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (www.dpa.gr).',
          ],
        },
        {
          h: '9. Cookies και δεδομένα στον browser σας',
          body: [
            {
              list: [
                'Ο ιστότοπος δεν χρησιμοποιεί cookies διαφήμισης ή στατιστικών. [Αν είναι ενεργό το Cloudflare Web Analytics στον λογαριασμό μας, μετρά επισκέψεις χωρίς cookies: προς επιβεβαίωση.]',
                'Αποθηκεύει στον browser σας την επιλογή γλώσσας (Ελληνικά ή Αγγλικά).',
                'Ο υπολογιστής εξοικονόμησης αποθηκεύει στον browser σας μια σύντομη εγγραφή (τα στοιχεία επικοινωνίας που γράψατε), ώστε να μη σταλούν δύο φορές τα ίδια αποτελέσματα. Αν διαγράψετε τα δεδομένα του browser για αυτόν τον ιστότοπο, διαγράφεται κι αυτή.',
                'Τον έλεγχο κατά του spam στο /form τον κάνει η Cloudflare, σύμφωνα με τη δική της πολιτική απορρήτου.',
              ],
            },
          ],
        },
        {
          h: '10. Ασφάλεια',
          body: [
            'Ό,τι στέλνετε μέσω του ιστότοπου ταξιδεύει κρυπτογραφημένο (HTTPS). Πρόσβαση στον διακομιστή και στη λίστα πελατών έχουν μόνο [όσοι λειτουργούν την Coreflow Automation]. Κανένα σύστημα δεν είναι απόλυτα ασφαλές. Αν μια παραβίαση θέσει σε κίνδυνο τα δεδομένα σας, θα ενημερώσουμε εσάς και την Αρχή όπως ορίζει ο νόμος.',
          ],
        },
        {
          h: '11. Παιδιά',
          body: ['Οι υπηρεσίες μας απευθύνονται σε επιχειρήσεις. Ο ιστότοπος δεν προορίζεται για παιδιά κάτω των 16 ετών και δεν συλλέγουμε εν γνώσει μας δεδομένα τους.'],
        },
        {
          h: '12. Αλλαγές σε αυτή την πολιτική',
          body: ['Όταν αλλάζουμε την πολιτική, ενημερώνουμε αυτή τη σελίδα και την ημερομηνία στην κορυφή. Αν μια αλλαγή σάς αφορά ως πελάτη, θα σας ενημερώσουμε απευθείας.'],
        },
        {
          h: '13. Επικοινωνία',
          body: ['[Επωνυμία νομικού προσώπου], [έδρα], [email επικοινωνίας].'],
        },
      ],
    },
    terms: {
      title: 'Όροι Χρήσης',
      metaTitle: 'Όροι Χρήσης | Coreflow Automation',
      version: 'Προσχέδιο της 4ης Δεκεμβρίου 2026',
      intro:
        'Αυτοί οι όροι ισχύουν όταν χρησιμοποιείτε αυτόν τον ιστότοπο ή συνεργάζεστε με την Coreflow Automation. Είναι γραμμένοι σε απλή γλώσσα. Αν μια υπογεγραμμένη πρόταση ορίζει κάτι διαφορετικό, ισχύει η πρόταση.',
      sections: [
        {
          h: '1. Ποιοι είμαστε',
          body: ['Την Coreflow Automation λειτουργεί η [επωνυμία νομικού προσώπου], [έδρα], ΑΦΜ [ΑΦΜ]. Email: [email επικοινωνίας].'],
        },
        {
          h: '2. Σε ποιους απευθύνονται',
          body: [
            'Οι υπηρεσίες μας απευθύνονται σε επιχειρήσεις και επαγγελματίες, όχι σε καταναλωτές.',
            'Ο ιστότοπος δίνει γενικές πληροφορίες. Τίποτα σε αυτόν δεν αποτελεί δεσμευτική προσφορά μέχρι να συμφωνήσουμε γραπτή πρόταση.',
          ],
        },
        {
          h: '3. Χρήση του ιστότοπου',
          body: [
            {
              list: [
                'Χρησιμοποιείτε τις φόρμες με ειλικρίνεια: χωρίς spam, ψευδή στοιχεία ή επιβλαβές περιεχόμενο.',
                'Το φωνητικό demo είναι για να δοκιμάσετε τον βοηθό μας. Μην το χρησιμοποιείτε για πραγματικές κρατήσεις ή επείγοντα και μην αναφέρετε ευαίσθητα προσωπικά στοιχεία.',
                'Ο υπολογιστής εξοικονόμησης και τα παραδείγματα δείχνουν εκτιμήσεις με βάση τα στοιχεία σας ή τυπικές περιπτώσεις. Δεν αποτελούν υπόσχεση αποτελεσμάτων.',
                'Μην προσπαθείτε να χαλάσετε, να υπερφορτώσετε ή να αντιγράψετε τον ιστότοπο ή το demo.',
              ],
            },
          ],
        },
        {
          h: '4. Πώς δουλεύουμε μαζί',
          body: [
            {
              list: [
                'Ξεκινάμε με μια δωρεάν κλήση για να καταλάβουμε την επιχείρησή σας. Δεν σας δεσμεύει σε τίποτα.',
                'Αν θέλετε να προχωρήσουμε, σας στέλνουμε γραπτή πρόταση: τι θα φτιάξουμε, την τιμή, τον χρόνο και τι χρειαζόμαστε από εσάς.',
                'Η πρόταση μαζί με αυτούς τους όρους αποτελούν τη συμφωνία μας. Αλλαγές στο αντικείμενο συμφωνούνται γραπτώς (αρκεί και email).',
              ],
            },
          ],
        },
        {
          h: '5. Τιμές και πληρωμή',
          body: [
            {
              list: [
                'Οι τιμές στον ιστότοπο είναι τιμές εκκίνησης. Η δική σας τιμή είναι αυτή της πρότασής σας.',
                'Συνήθως υπάρχει ένα εφάπαξ κόστος εγκατάστασης και μια μηνιαία χρέωση. [Πώς εφαρμόζεται ο ΦΠΑ.]',
                'Τα τιμολόγια εξοφλούνται μέσα σε [14] ημέρες. Αν μια πληρωμή καθυστερήσει πάνω από [30] ημέρες, μπορούμε να αναστείλουμε την υπηρεσία αφού σας ενημερώσουμε γραπτώς.',
              ],
            },
          ],
        },
        {
          h: '6. Μηνιαία πλάνα και ακύρωση',
          body: [
            {
              list: [
                'Τα μηνιαία πλάνα ανανεώνονται κάθε μήνα, εκτός αν η πρότασή σας ορίζει κάτι άλλο.',
                'Μπορείτε να ακυρώσετε με email, με προειδοποίηση [30] ημερών.',
                'Όταν ακυρώνετε, σας δίνουμε αντίγραφο των δεδομένων και των ρυθμίσεών σας σε κοινή μορφή και απενεργοποιούμε το σύστημα [την ημερομηνία που συμφωνήσαμε].',
              ],
            },
          ],
        },
        {
          h: '7. Τι χρειαζόμαστε από εσάς',
          body: [
            {
              list: [
                'Σωστές πληροφορίες και έγκαιρη πρόσβαση στους λογαριασμούς και στα εργαλεία που χρειαζόμαστε.',
                'Νόμιμη χρήση του συστήματος: για παράδειγμα, να ενημερώνετε όσους καλούν ότι μιλούν με βοηθό AI και, αν οι κλήσεις ηχογραφούνται, ότι ηχογραφούνται.',
                'Το δικό σας περιεχόμενο, όπως τιμές, ωράριο και απαντήσεις. Ελέγξτε τι λέει ο βοηθός για την επιχείρησή σας πριν ενεργοποιηθεί.',
              ],
            },
          ],
        },
        {
          h: '8. Υπηρεσίες άλλων εταιρειών',
          body: [
            'Τα συστήματά μας λειτουργούν πάνω σε υπηρεσίες άλλων εταιρειών (τηλεφωνικές γραμμές, μοντέλα AI, φιλοξενία, εφαρμογές μηνυμάτων). Ισχύουν και οι δικοί τους όροι και τιμές. Αν κάποια αλλάξει ή έχει διακοπή, θα σας βοηθήσουμε να το διορθώσετε ή να την αντικαταστήσετε, αλλά δεν την ελέγχουμε εμείς.',
          ],
        },
        {
          h: '9. Τι μπορεί και τι δεν μπορεί να κάνει η AI',
          body: [
            'Οι βοηθοί AI μπορεί να παρεξηγήσουν κάποιον ή να κάνουν λάθη. Τους ρυθμίζουμε με όρια και με τρόπο να φτάνει κανείς σε άνθρωπο, και τους δοκιμάζουμε πριν ενεργοποιηθούν. Ελέγχετε ό,τι είναι σημαντικό, όπως κρατήσεις ή τιμές. Ο βοηθός δεν δίνει ιατρικές, νομικές ή οικονομικές συμβουλές.',
          ],
        },
        {
          h: '10. Τα δεδομένα των πελατών σας',
          body: [
            'Όταν τα συστήματά μας χειρίζονται προσωπικά δεδομένα των πελατών σας, το κάνουμε μόνο με τις οδηγίες σας, ως εκτελούντες την επεξεργασία για λογαριασμό σας κατά τον ΓΚΠΔ. Πριν ξεκινήσουμε, υπογράφουμε μαζί σας σύμβαση επεξεργασίας δεδομένων [υπόδειγμα προς σύνταξη]. Πώς χειριζόμαστε τα δεδομένα όσων χρησιμοποιούν αυτόν τον ιστότοπο εξηγείται στην Πολιτική Απορρήτου.',
          ],
        },
        {
          h: '11. Σε ποιον ανήκει τι',
          body: [
            {
              list: [
                'Τα δεδομένα και το περιεχόμενό σας παραμένουν δικά σας.',
                'Τα δικά μας εργαλεία, templates και η τεχνογνωσία μας παραμένουν δικά μας.',
                'Μπορείτε να χρησιμοποιείτε το σύστημα που φτιάχνουμε για την επιχείρησή σας [όσο είναι ενεργό το πλάνο σας / μετά την πλήρη εξόφληση: προς απόφαση].',
              ],
            },
          ],
        },
        {
          h: '12. Εμπιστευτικότητα',
          body: ['Κρατάμε εμπιστευτικές τις πληροφορίες της επιχείρησής σας και ζητάμε το ίδιο από εσάς για τις τιμές και τις μεθόδους μας. Αυτό δεν ισχύει για πληροφορίες που είναι ήδη δημόσιες.'],
        },
        {
          h: '13. Η ευθύνη μας',
          body: [
            {
              list: [
                'Κάνουμε τη δουλειά με επιμέλεια και διορθώνουμε χωρίς επιπλέον χρέωση σφάλματα που προκαλέσαμε εμείς.',
                'Δεν μπορούμε να εγγυηθούμε συγκεκριμένα αποτελέσματα, όπως αριθμό κρατήσεων ή εξοικονόμηση.',
                'Η συνολική μας ευθύνη στο πλαίσιο μιας συμφωνίας περιορίζεται στο [ποσό που πληρώσατε τους τελευταίους 3 μήνες], εκτός όπου ο νόμος δεν επιτρέπει περιορισμό.',
              ],
            },
          ],
        },
        {
          h: '14. Λήξη της συμφωνίας',
          body: [
            'Κάθε πλευρά μπορεί να λύσει αμέσως τη συμφωνία αν η άλλη την παραβιάσει σοβαρά και δεν το διορθώσει μέσα σε [14] ημέρες αφού ενημερωθεί. Όταν λήξει, επιστρέφουμε ή διαγράφουμε τα δεδομένα σας όπως συμφωνήσαμε.',
          ],
        },
        {
          h: '15. Αλλαγές στους όρους',
          body: ['Μπορεί να ενημερώσουμε αυτούς τους όρους. Η ημερομηνία στην κορυφή δείχνει την τρέχουσα έκδοση. Για ενεργούς πελάτες, οι αλλαγές ισχύουν από τον επόμενο μήνα χρέωσης αφού σας ενημερώσουμε.'],
        },
        {
          h: '16. Εφαρμοστέο δίκαιο και διαφορές',
          body: ['Ισχύει το ελληνικό δίκαιο. Θα προσπαθούμε πρώτα να λύνουμε κάθε διαφωνία με συζήτηση. Αν αυτό δεν πετύχει, αρμόδια είναι τα δικαστήρια [πόλη].'],
        },
        {
          h: '17. Επικοινωνία',
          body: ['[Επωνυμία νομικού προσώπου], [έδρα], [email επικοινωνίας].'],
        },
      ],
    },
  },
};
