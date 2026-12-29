import { ref } from 'vue';

const STORAGE_KEY = 'manzili_lang';
const initialLanguage = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
const lang = ref(['en', 'sw'].includes(initialLanguage) ? initialLanguage : 'en');

// Strings are keyed by their English UI text so existing pages can be localized
// centrally, including labels created from API data and shared components.
const swText = {
  'Control Panel': 'Ubao wa udhibiti', 'Units': 'Nyumba', 'Tenants': 'Wapangaji', 'Send': 'Tuma',
  'Archive': 'Kumbukumbu', 'Archives': 'Kumbukumbu', 'Logs': 'Kumbukumbu za shughuli',
  'All properties': 'Mali zote', 'Panel': 'Ubao', 'Refresh': 'Onyesha upya',
  'Pulling resources': 'Inapakia data', 'Loading': 'Inapakia', 'Showing': 'Inaonyesha',
  'Back to today': 'Rudi leo', 'Net income': 'Mapato halisi', 'Rent collected': 'Kodi iliyokusanywa',
  'Maintenance spend': 'Gharama za matengenezo', 'Update': 'Sasisha', 'Pending': 'Inasubiri',
  'Overdue': 'Imechelewa', 'Occupancy': 'Kiwango cha upangaji', 'Deposits': 'Amana',
  'Paid up': 'Imelipwa kikamilifu', 'Income, last 6 months': 'Mapato ya miezi 6 iliyopita',
  'Payments': 'Malipo', 'Live': 'Moja kwa moja', 'Offline': 'Haijaunganishwa', 'History': 'Historia',
  'Houses by type': 'Nyumba kulingana na aina', 'Add house': 'Ongeza nyumba', 'Prices': 'Bei',
  'Overdue rent by age': 'Kodi iliyochelewa kulingana na muda', 'Sign out': 'Toka',
  'Add property': 'Ongeza mali', 'Control Panel is up to date.': 'Ubao wa udhibiti umesasishwa.',
  'Property': 'Mali', 'All': 'Zote', 'Houses': 'Nyumba', 'Please enter': 'Tafadhali weka',
  'Filter': 'Chuja', 'English': 'Kiingereza', 'Swahili': 'Kiswahili', 'Broadcast': 'Tangaza',
  'Main navigation': 'Urambazaji mkuu', 'Edit property': 'Hariri mali',
  'Please enter the property name and address.': 'Tafadhali weka jina na anwani ya mali.',
  'Name': 'Jina', 'Address': 'Anwani', 'City': 'Jiji', 'Floors': 'Ghorofa', 'Cancel': 'Ghairi',
  'Save changes': 'Hifadhi mabadiliko', 'Save property': 'Hifadhi mali',
  'Add a property first, then you can add houses to it.': 'Ongeza mali kwanza, kisha unaweza kuongeza nyumba zake.',
  'Please enter the house number, for example A1.': 'Tafadhali weka nambari ya nyumba, kwa mfano A1.',
  'Please enter the monthly rent.': 'Tafadhali weka kodi ya kila mwezi.',
  'You need a property before you can add houses.': 'Unahitaji mali kabla ya kuongeza nyumba.',
  'House type': 'Aina ya nyumba', 'Floor': 'Ghorofa', 'House number': 'Nambari ya nyumba',
  'Monthly rent (KES)': 'Kodi ya kila mwezi (KES)', 'Tenant name': 'Jina la mpangaji',
  'Current tenant': 'Mpangaji wa sasa', 'Tenant phone': 'Simu ya mpangaji', 'Save house': 'Hifadhi nyumba',
  'Caretaker access': 'Ufikiaji wa msimamizi',
  'Create a separate login, assign properties, and grant only the sections and actions this caretaker needs.': 'Tengeneza akaunti tofauti, mpe mali, na uruhusu sehemu na vitendo anavyohitaji tu.',
  'Loading caretaker access…': 'Inapakia mipangilio ya ufikiaji wa msimamizi…',
  'Update caretaker access': 'Sasisha ufikiaji wa msimamizi', 'New caretaker': 'Msimamizi mpya',
  'Login credentials stay unchanged. These changes apply immediately.': 'Taarifa za kuingia hazitabadilika. Mabadiliko haya yataanza kutumika mara moja.',
  'Full name': 'Jina kamili', 'Login email': 'Barua pepe ya kuingia', 'Temporary password': 'Nenosiri la muda',
  'Assigned properties': 'Mali alizopangiwa', 'Add a property before creating a caretaker account.': 'Ongeza mali kabla ya kutengeneza akaunti ya msimamizi.',
  'Allowed sections and actions': 'Sehemu na vitendo vinavyoruhusiwa', 'Cancel edit': 'Ghairi uhariri',
  'Close': 'Funga', 'Saving…': 'Inahifadhi…', 'Save access': 'Hifadhi ruhusa',
  'Create caretaker': 'Tengeneza akaunti ya msimamizi', 'Existing caretakers': 'Wasimamizi waliopo',
  'No properties': 'Hakuna mali', 'Edit access': 'Hariri ruhusa', 'Disable': 'Zima', 'Disabled': 'Imezimwa',
  'Assign at least one property.': 'Mpe angalau mali moja.', 'Select at least one permission.': 'Chagua angalau ruhusa moja.',
  'Caretaker access updated.': 'Ufikiaji wa msimamizi umesasishwa.',
  'Caretaker account created. Share the login credentials securely.': 'Akaunti ya msimamizi imetengenezwa. Mpe taarifa za kuingia kwa njia salama.',
  'Caretaker access disabled.': 'Ufikiaji wa msimamizi umezimwa.', 'Today': 'Leo', 'Choose a date': 'Chagua tarehe',
  'Calendar': 'Kalenda', 'Previous month': 'Mwezi uliotangulia', 'Next month': 'Mwezi ujao',
  'View the system as it was up to 2 weeks ago.': 'Tazama hali ya mfumo hadi wiki 2 zilizopita.',
  'Close modal': 'Funga', 'No rent due': 'Hakuna kodi inayodaiwa', 'Part paid': 'Imelipwa kwa sehemu',
  'Single': 'Chumba kimoja', 'Bedsitter': 'Bedsitter', 'Studio': 'Studio', '1 bedroom': 'Chumba 1 cha kulala',
  '2 bedroom': 'Vyumba 2 vya kulala', '3 bedroom': 'Vyumba 3 vya kulala', '4 bedroom': 'Vyumba 4 vya kulala',
  'Not set': 'Haijawekwa', 'No sections are enabled for this account': 'Hakuna sehemu zilizowezeshwa kwa akaunti hii',
  'Ask your landlord or administrator to grant access, or sign out.': 'Mwombe mwenye nyumba au msimamizi akupe ruhusa, au utoke.',
  'Archives': 'Kumbukumbu', 'Tenants who have moved out. Their records are permanently deleted 60 days after they vacate.': 'Wapangaji waliohama. Rekodi zao hufutwa kabisa baada ya siku 60 tangu wahame.',
  'Tenant': 'Mpangaji', 'ID no.': 'Nambari ya kitambulisho', 'House': 'Nyumba', 'Vacated': 'Imeachwa',
  'Total paid': 'Jumla iliyolipwa', 'Unpaid at exit': 'Haijalipwa wakati wa kuhama', 'Deposit': 'Amana',
  'Deleted in': 'Itifutwa baada ya', 'None': 'Hakuna', 'The archive is empty': 'Kumbukumbu hazina chochote',
  "When you vacate a house, the tenant's details are kept here for 60 days.": 'Unapofanya nyumba iwe wazi, taarifa za mpangaji huhifadhiwa hapa kwa siku 60.',
  'Send one message to all tenants, a group, or people you pick.': 'Tuma ujumbe mmoja kwa wapangaji wote, kikundi, au watu unaowachagua.',
  'Your message': 'Ujumbe wako', 'Message': 'Ujumbe', 'Insert {name}': 'Ingiza {name}', 'Insert {house}': 'Ingiza {house}',
  'Who should get it?': 'Nani apokee?', 'By filters': 'Kwa vichujio', 'Pick tenants': 'Chagua wapangaji',
  'House type': 'Aina ya nyumba', 'All types': 'Aina zote', 'All floors': 'Ghorofa zote', 'Rent status': 'Hali ya kodi',
  'Any': 'Yoyote', 'Paid': 'Imelipwa', 'Not fully paid': 'Haijalipwa kikamilifu',
  'Find a tenant': 'Tafuta mpangaji', 'Select all shown': 'Chagua wote wanaoonyeshwa', 'Clear': 'Futa chaguo',
  'Tenants': 'Wapangaji', 'No tenants match these filters.': 'Hakuna wapangaji wanaolingana na vichujio hivi.',
  'Counting recipients...': 'Inahesabu wapokeaji...', 'Review and send': 'Kagua na utume',
  'Write a message to enable sending.': 'Andika ujumbe ili kuwezesha utumaji.', 'Tick at least one tenant.': 'Chagua angalau mpangaji mmoja.',
  'Send this message?': 'Utume ujumbe huu?', 'Go back': 'Rudi', 'Send now': 'Tuma sasa', 'Broadcast finished': 'Utumaji umekamilika',
  'These could not be reached:': 'Hawa hawakuweza kufikiwa:', 'Done': 'Sawa',
  'Add caretaker': 'Ongeza msimamizi', 'Properties': 'Mali', 'We could not load the Control Panel': 'Hatukuweza kupakia ubao wa udhibiti',
  'Please check your connection and try again.': 'Tafadhali angalia muunganisho wako kisha ujaribu tena.', 'Try again': 'Jaribu tena',
  'Collected': 'Yaliyokusanywa', 'Net after maintenance': 'Mapato halisi baada ya matengenezo', 'Auto refresh': 'Husasishwa kiotomatiki',
  'Shows each time a tenant pays rent.': 'Huonyesha kila wakati mpangaji anapolipa kodi.', 'No payments yet': 'Bado hakuna malipo',
  'New payments will appear here the moment they arrive.': 'Malipo mapya yataonekana hapa mara tu yanapowasili.',
  'Paid in full': 'Imelipwa kikamilifu', 'Occupied': 'Imepangishwa', 'Vacant': 'Iko wazi',
  'No houses yet': 'Bado hakuna nyumba', 'Add a house to start tracking occupancy.': 'Ongeza nyumba ili uanze kufuatilia upangaji.',
  'No prices set yet': 'Bado hakuna bei zilizowekwa',
  'Set a price per house type once, and it fills in automatically when you add a house or tenant.': 'Weka bei kwa kila aina ya nyumba; itajazwa kiotomatiki unapoongeza nyumba au mpangaji.',
  'Floor prices only': 'Bei za ghorofa pekee', 'Edit prices': 'Hariri bei', 'No properties yet': 'Bado hakuna mali',
  'Add a property to set its prices.': 'Ongeza mali ili uweke bei zake.',
  'Add a property first, then you can record maintenance spend.': 'Ongeza mali kwanza, kisha unaweza kurekodi gharama za matengenezo.',
  'Please enter an amount (use 0 if nothing was spent).': 'Tafadhali weka kiasi (weka 0 ikiwa hakuna kilichotumika).',
  'Maintenance spend updated. Net income has been recalculated.': 'Gharama za matengenezo zimesasishwa. Mapato halisi yamekokotolewa upya.',
  'Update maintenance spend': 'Sasisha gharama za matengenezo', 'Amount spent (KES)': 'Kiasi kilichotumika (KES)',
  'Note (optional)': 'Maelezo (si lazima)', 'Save': 'Hifadhi', 'Please enter your email and password.': 'Tafadhali weka barua pepe na nenosiri lako.',
  'Email': 'Barua pepe', 'Password': 'Nenosiri', 'Hide password': 'Ficha nenosiri', 'Show password': 'Onyesha nenosiri',
  'Loading database...': 'Inapakia hifadhidata...', 'Login role': 'Aina ya akaunti ya kuingia', 'Landlord': 'Mwenye nyumba',
  'Caretaker': 'Msimamizi', 'Create landlord account': 'Tengeneza akaunti ya mwenye nyumba', 'Signing in...': 'Inaingia...',
  'Sign in': 'Ingia', 'Full name': 'Jina kamili', 'Confirm password': 'Thibitisha nenosiri',
  'Enter your password again': 'Weka nenosiri lako tena', 'Verification code': 'Msimbo wa uthibitishaji',
  'Cancel': 'Ghairi', 'Creating...': 'Inatengeneza...', 'Verify & create account': 'Thibitisha na utengeneze akaunti',
  'Create account': 'Tengeneza akaunti', 'The passwords do not match.': 'Nenosiri hazilingani.',
  'Enter the 6-digit identity verification code.': 'Weka msimbo wa uthibitishaji wa utambulisho wenye tarakimu 6.',
  'Choose a password with at least 8 characters.': 'Chagua nenosiri lenye vibambo 8 au zaidi.',
  'Please fill in your name, email and both password fields.': 'Tafadhali jaza jina, barua pepe na sehemu zote mbili za nenosiri.',
  'Your session ended. Please sign in again.': 'Kipindi chako cha kuingia kimeisha. Tafadhali ingia tena.',
  'Logs': 'Kumbukumbu za shughuli', 'Every M-Pesa message and activity in the system, newest first.': 'Ujumbe wote wa M-Pesa na shughuli za mfumo, kuanzia mpya zaidi.',
  'All': 'Zote', 'Messages': 'Ujumbe', 'Broadcasts': 'Matangazo', 'Finance': 'Fedha', 'Sign-ins': 'Kuingia',
  'System': 'Mfumo', 'Search the logs': 'Tafuta kwenye kumbukumbu', 'Nothing here yet': 'Bado hakuna chochote hapa',
  'Activity will be recorded as it happens.': 'Shughuli zitarekodiwa zinapotokea.', 'Load older entries': 'Pakia rekodi za zamani zaidi',
  'Pay your rent': 'Lipa kodi yako', 'Pay your rent securely with M-Pesa': 'Lipa kodi yako kwa usalama kupitia M-Pesa',
  'This page is not available': 'Ukurasa huu haupatikani', 'Select your house number': 'Chagua nambari ya nyumba yako',
  'Choose your house': 'Chagua nyumba yako', 'No occupied houses are listed for this property yet.': 'Bado hakuna nyumba zilizopangishwa zilizoorodheshwa kwa mali hii.',
  'Continue': 'Endelea', 'Phone number registered with your landlord': 'Nambari ya simu uliyosajili kwa mwenye nyumba',
  'Find my rent': 'Tafuta kodi yangu', 'Back': 'Rudi', 'Month': 'Mwezi', 'Due date': 'Tarehe ya mwisho ya malipo',
  'Rent': 'Kodi', 'Paid so far': 'Iliyolipwa hadi sasa', 'Amount to pay (whole shillings)': 'Kiasi cha kulipa (shilingi kamili)',
  'M-Pesa number': 'Nambari ya M-Pesa', 'Check your phone': 'Angalia simu yako',
  'Enter your M-Pesa PIN to approve the payment. Please keep this page open.': 'Weka PIN yako ya M-Pesa ili kuthibitisha malipo. Tafadhali usifunge ukurasa huu.',
  'Payment received. Thank you!': 'Malipo yamepokelewa. Asante!', 'Download receipt': 'Pakua risiti',
  'Pay the rest': 'Lipa salio', 'Please enter the full phone number, for example 0712 345 678.': 'Tafadhali weka nambari kamili ya simu, kwa mfano 0712 345 678.',
  'Please enter a whole number of shillings, for example 5000.': 'Tafadhali weka kiasi cha shilingi kamili, kwa mfano 5000.',
  'The payment was cancelled on your phone. You can try again.': 'Malipo yameghairiwa kwenye simu yako. Unaweza kujaribu tena.',
  'The payment did not go through. You can try again.': 'Malipo hayakukamilika. Unaweza kujaribu tena.',
  'Tenants': 'Wapangaji', 'Who lives where, whether rent and deposit are paid.': 'Nani anaishi wapi, na kama kodi na amana zimelipwa.',
  'Add tenant': 'Ongeza mpangaji', 'Rent status': 'Hali ya kodi', 'All rent statuses': 'Hali zote za kodi',
  'Date added': 'Tarehe iliyoongezwa', 'Edit tenant': 'Hariri mpangaji', 'Edit details': 'Hariri taarifa',
  'Send reminder': 'Tuma kikumbusho', 'No tenants match': 'Hakuna wapangaji wanaolingana',
  'Try clearing the search or filter.': 'Jaribu kufuta utafutaji au kichujio.', 'No tenants yet': 'Bado hakuna wapangaji',
  'Add your first tenant to start tracking rent.': 'Ongeza mpangaji wako wa kwanza ili uanze kufuatilia kodi.',
  'You have no properties yet.': 'Bado huna mali.', 'There is no vacant house in this property.': 'Hakuna nyumba iliyo wazi kwenye mali hii.',
  'House type': 'Aina ya nyumba', 'Rent fills in from your price list for the property, type and floor.': 'Kodi hujazwa kutoka kwenye orodha yako ya bei kulingana na mali, aina ya nyumba na ghorofa.',
  'Phone number': 'Nambari ya simu', 'ID number': 'Nambari ya kitambulisho', 'Email (optional)': 'Barua pepe (si lazima)',
  'Deposit and dates': 'Amana na tarehe', 'Deposit amount (KES)': 'Kiasi cha amana (KES)', 'Leave blank if none': 'Acha wazi ikiwa hakuna',
  'Deposit status': 'Hali ya amana', 'Not yet paid': 'Bado haijalipwa', 'Move-in date': 'Tarehe ya kuhamia',
  'Rent due on day (1-28)': 'Kodi hulipwa tarehe (1-28)', 'Send reminders by': 'Tuma vikumbusho kupitia',
  'SMS': 'SMS', 'Email (enter an email address first)': 'Barua pepe (weka anwani ya barua pepe kwanza)',
  'Name, phone and ID number are required.': 'Jina, simu na nambari ya kitambulisho vinahitajika.',
  "Please enter the tenant's full name.": 'Tafadhali weka jina kamili la mpangaji.',
  "Please enter the tenant's phone number.": 'Tafadhali weka nambari ya simu ya mpangaji.',
  "Please enter the tenant's ID number.": 'Tafadhali weka nambari ya kitambulisho ya mpangaji.',
  'Units': 'Nyumba', 'See which houses are occupied or vacant, and who lives where.': 'Angalia nyumba zilizopangishwa au zilizo wazi, na nani anaishi wapi.',
  'Properties and payment QR codes': 'Mali na misimbo ya QR ya malipo', 'Delete property': 'Futa mali',
  'Payment QR': 'QR ya malipo', 'Search house, name, phone or ID': 'Tafuta nyumba, jina, simu au kitambulisho',
  'Status': 'Hali', 'Type': 'Aina', 'Phone': 'Simu', 'Since': 'Tangu', 'Tenure': 'Muda wa upangaji',
  'Delete house': 'Futa nyumba', 'Vacate': 'Fanya nyumba iwe wazi', 'No vacant houses': 'Hakuna nyumba zilizo wazi',
  'Every house is currently occupied.': 'Nyumba zote zimepangishwa kwa sasa.', 'Nothing to show': 'Hakuna cha kuonyesha',
  'Try a different search or filter.': 'Jaribu utafutaji au kichujio kingine.', 'Floor number': 'Nambari ya ghorofa',
  'Default rent (KES)': 'Kodi ya kawaida (KES)', 'Generate QR': 'Tengeneza QR', 'Print': 'Chapisha',
  'This action is permanent.': 'Kitendo hiki hakiwezi kutenduliwa.', 'This is irreversible.': 'Kitendo hiki hakiwezi kutenduliwa.',
  'Keep tenant': 'Mweke mpangaji', 'Yes, vacate': 'Ndiyo, fanya nyumba iwe wazi',
  'Account-creation protocols are restricted to the Developer/Admin. Caretakers are only added by a landlord account': 'Uundaji wa akaunti umewekewa Developer/Admin pekee. Wasimamizi huongezwa na akaunti ya mwenye nyumba pekee.',
  'security cascade : Enter code sent to developer email.': 'Msururu wa usalama: Weka msimbo uliotumwa kwa barua pepe ya msanidi.',
  'Show account password': 'Onyesha nenosiri la akaunti', 'Hide account password': 'Ficha nenosiri la akaunti',
  'At least 8 characters': 'Angalau vibambo 8', '6-digit code': 'Msimbo wa tarakimu 6',
  'Switch to Swahili': 'Badili kwenda Kiswahili', 'Switch to English': 'Badili kwenda Kiingereza',
  'Loading...': 'Inapakia...', 'Loading…': 'Inapakia…', 'Save': 'Hifadhi', 'Delete': 'Futa',
  'Try again': 'Jaribu tena', 'No rent due': 'Hakuna kodi inayodaiwa', 'Part paid': 'Imelipwa kwa sehemu',
  'paid': 'Imelipwa', 'pending': 'Inasubiri', 'overdue': 'Imechelewa', 'vacant': 'Wazi',
  'occupied': 'Imepangishwa', 'active': 'Inatumika', 'inactive': 'Haifanyi kazi', 'success': 'Imefaulu',
  'failed': 'Imeshindwa', 'partial': 'Sehemu', 'not_paid': 'Haijalipwa',
  'Your full name': 'Jina lako kamili', 'Your password': 'Nenosiri lako', 'you@example.com': 'wewe@example.com',
  'At least 8 characters. Give it to the caretaker privately.': 'Angalau vibambo 8. Mpe msimamizi kwa faragha.',
  'e.g. Sunrise Apartments': 'mfano, Sunrise Apartments', 'e.g. Plumber and paint': 'mfano, Fundi bomba na rangi',
  'e.g. Hello {name}, water will be off tomorrow from 9am to 1pm.': 'mfano, Habari {name}, maji hayatakuwepo kesho kuanzia saa 9 asubuhi hadi saa 1 alasiri.',
  'SMS or email': 'SMS au barua pepe', 'Search name, phone, ID or house': 'Tafuta jina, simu, kitambulisho au nyumba',
  'ID no.': 'Nambari ya kitambulisho', 'Date added': 'Tarehe iliyoongezwa', 'Balance': 'Salio',
  'All rent statuses': 'Hali zote za kodi', 'Not fully paid': 'Haijalipwa kikamilifu', 'Not yet paid': 'Bado haijalipwa',
  'No tenants match': 'Hakuna wapangaji wanaolingana', 'Add your first tenant to start tracking rent.': 'Ongeza mpangaji wako wa kwanza ili uanze kufuatilia kodi.',
  'Please choose a house, or add one with the Add house button.': 'Tafadhali chagua nyumba, au ongeza moja kwa kutumia kitufe cha Ongeza nyumba.',
  'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.', 'No payments yet': 'Bado hakuna malipo',
  'No houses yet': 'Bado hakuna nyumba', 'No properties yet': 'Bado hakuna mali',
  'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.', 'No prices set yet': 'Bado hakuna bei zilizowekwa',
  'Collected / maintenance': 'Yaliyokusanywa / matengenezo', 'Deducted from your net income': 'Imeondolewa kwenye mapato yako halisi',
  'Not yet due, or part paid': 'Bado haijafika tarehe ya malipo, au imelipwa kwa sehemu',
  'Past the due date': 'Tarehe ya mwisho ya malipo imepita', 'Tenants who had paid in full': 'Wapangaji waliokuwa wamelipa kikamilifu',
  'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.', 'No payments yet': 'Bado hakuna malipo',
  'No houses yet': 'Bado hakuna nyumba', 'No properties yet': 'Bado hakuna mali',
  'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.', 'No prices set yet': 'Bado hakuna bei zilizowekwa',
  'Total paid': 'Jumla iliyolipwa', 'No rent due': 'Hakuna kodi inayodaiwa',
  'Pay your rent': 'Lipa kodi yako', 'balance': 'salio', '(overdue)': '(imechelewa)',
  'We have not received confirmation yet. If money left your M-Pesa you will get an SMS receipt shortly.': 'Bado hatujapokea uthibitisho. Ikiwa pesa zimetoka kwenye M-Pesa yako, utapokea risiti kwa SMS hivi karibuni.',
  'Search the logs': 'Tafuta kwenye kumbukumbu', 'Sign-ins': 'Kuingia', 'Nothing here yet': 'Bado hakuna chochote hapa',
  'Properties and payment QR codes': 'Mali na misimbo ya QR ya malipo', 'Payment QR': 'QR ya malipo',
  'Default rent (KES)': 'Kodi ya kawaida (KES)', 'Floor number': 'Nambari ya ghorofa',
  'This QR will open the payment page for the chosen house type and floor, with the rent pre-filled and editable.': 'QR hii itafungua ukurasa wa malipo wa aina ya nyumba na ghorofa uliyochagua, huku kodi ikiwa imejazwa na inaweza kuhaririwa.',
  'Delete property?': 'Ufute mali?', 'Delete house?': 'Ufute nyumba?', 'This action is irreversible.': 'Kitendo hiki hakiwezi kutenduliwa.',
  'Only delete a property after the houses are vacant and no lease history remains.': 'Futa mali tu baada ya nyumba zote kuwa wazi na historia ya upangaji kuondolewa.',
  'Only delete a house when it has no active tenant or lease history.': 'Futa nyumba tu ikiwa haina mpangaji wa sasa wala historia ya upangaji.',
  'Their details move to Archives and are permanently deleted after 60 days.': 'Taarifa zake zitahamishwa kwenye Kumbukumbu na kufutwa kabisa baada ya siku 60.',
  'Any unpaid rent is recorded in the archive and stops reminders.': 'Kodi yoyote isiyolipwa itarekodiwa kwenye kumbukumbu na vikumbusho vitasitishwa.',
  'Tenant details are permanently deleted after 60 days.': 'Taarifa za mpangaji zitafutwa kabisa baada ya siku 60.',
  'Broadcast': 'Tangaza', 'Your message': 'Ujumbe wako', 'Message': 'Ujumbe', 'Who should get it?': 'Nani apokee?',
  'All types': 'Aina zote', 'All floors': 'Ghorofa zote', 'Find a tenant': 'Tafuta mpangaji',
  'Select all shown': 'Chagua wote wanaoonyeshwa', 'Clear': 'Futa chaguo', 'Counting recipients...': 'Inahesabu wapokeaji...',
  'Review and send': 'Kagua na utume', 'Write a message to enable sending.': 'Andika ujumbe ili kuwezesha utumaji.',
  'Tick at least one tenant.': 'Chagua angalau mpangaji mmoja.', 'Send this message?': 'Utume ujumbe huu?',
  'Go back': 'Rudi', 'Send now': 'Tuma sasa', 'Broadcast finished': 'Utumaji umekamilika',
  'Delivered': 'Imefikishwa', 'Failed': 'Imeshindwa', 'No tenants match these filters.': 'Hakuna wapangaji wanaolingana na vichujio hivi.',
  'You do not have permission to do that.': 'Huna ruhusa ya kufanya hivyo.',
  'We could not find what you were looking for.': 'Hatukuweza kupata ulichokuwa unatafuta.',
  'just now': 'sasa hivi', 'Today': 'Leo', 'Tomorrow': 'Kesho', 'Yesterday': 'Jana',
  'January': 'Januari', 'February': 'Februari', 'March': 'Machi', 'April': 'Aprili', 'May': 'Mei',
  'June': 'Juni', 'July': 'Julai', 'August': 'Agosti', 'September': 'Septemba', 'October': 'Oktoba',
  'November': 'Novemba', 'December': 'Desemba', 'Mo': 'Jt', 'Tu': 'J3', 'We': 'J4', 'Th': 'Al', 'Fr': 'Ij', 'Sa': 'Jm', 'Su': 'Jp',
  'The best investment on earth is earth.': 'Uwekezaji bora zaidi duniani ni ardhi.',
  '🛈 Account-creation protocols are restricted to the Developer/Admin.Caretakers are only added by a landlord account': '🛈 Uundaji wa akaunti umewekewa Developer/Admin pekee. Wasimamizi huongezwa na akaunti ya mwenye nyumba pekee.',
  'Landlords grow rich in their sleep without working, risking, or economizing.': 'Wamiliki wa nyumba hutajirika usingizini bila kufanya kazi, kuhatarisha au kubana matumizi.',
  'Property has its duties as well as its rights.': 'Mali ina wajibu wake pamoja na haki zake.',
  'Buying real estate is not only the best way, the quickest way, the safest way, but the only way to become wealthy.': 'Kununua mali isiyohamishika si njia bora, ya haraka na salama tu, bali ndiyo njia pekee ya kuwa tajiri.',
  'Owning a home is a keystone of wealth, both financial affluence and emotional security.': 'Kumiliki nyumba ni msingi wa utajiri, ustawi wa kifedha na usalama wa kihisia.',
  "Don't wait to buy real estate. Buy real estate and wait.": 'Usisubiri kununua mali isiyohamishika. Nunua mali hiyo, kisha usubiri.',
  "We can't reach the server right now. Please check your internet connection and try again.": 'Haiwezekani kuwasiliana na seva kwa sasa. Tafadhali angalia muunganisho wako wa intaneti kisha ujaribu tena.',
  'Something went wrong on our side. Please try again in a moment.': 'Hitilafu imetokea kwenye mfumo wetu. Tafadhali jaribu tena baada ya muda mfupi.',
  'Your session has ended. Please sign in again.': 'Kipindi chako cha kuingia kimeisha. Tafadhali ingia tena.',
  'This page is not available': 'Ukurasa huu haupatikani', 'No tenant found for those details.': 'Hakuna mpangaji aliyepatikana kwa taarifa hizo.',
  'The payment could not be started. Please try again.': 'Malipo hayakuweza kuanzishwa. Tafadhali jaribu tena.',
  'The request could not be completed. Please try again.': 'Ombi halikuweza kukamilishwa. Tafadhali jaribu tena.',
  'No tenants are available.': 'Hakuna wapangaji wanaopatikana.', 'No properties found.': 'Hakuna mali zilizopatikana.',
  'All floors': 'Ghorofa zote', 'Floor prices only': 'Bei za ghorofa pekee', 'Floors': 'Ghorofa',
  'New payments will appear here the moment they arrive.': 'Malipo mapya yataonekana hapa mara tu yanapowasili.',
  'This page is not available': 'Ukurasa huu haupatikani', 'House': 'Nyumba', 'Type': 'Aina',
  'No rent due': 'Hakuna kodi inayodaiwa', 'Not fully paid': 'Haijalipwa kikamilifu',
  'Deposit status': 'Hali ya amana', 'Choose your house': 'Chagua nyumba yako',
  'You have no properties yet.': 'Bado huna mali.', 'Please enter the tenant’s full name.': 'Tafadhali weka jina kamili la mpangaji.',
  'The account could not be created. Please try again.': 'Akaunti haikuweza kutengenezwa. Tafadhali jaribu tena.',
  'Account-creation protocols are restricted to the Developer/Admin.Caretakers are only added by a landlord account': 'Uundaji wa akaunti umewekewa Developer/Admin pekee. Wasimamizi huongezwa na akaunti ya mwenye nyumba pekee.',
  'Confirm': 'Thibitisha', 'Delete tenant': 'Futa mpangaji', 'Save tenant': 'Hifadhi mpangaji',
  'Edit house': 'Hariri nyumba', 'Edit details': 'Hariri taarifa', 'Save house': 'Hifadhi nyumba',
  'Show password': 'Onyesha nenosiri', 'Hide password': 'Ficha nenosiri', 'Current password': 'Nenosiri la sasa',
  'The best investment on earth is earth.': 'Uwekezaji bora zaidi duniani ni ardhi.',
  'Price list: this property, house type and floor': 'Orodha ya bei ya mali, aina ya nyumba na ghorofa hii',
  'No price set for this combination yet. Enter the rent, or set prices on the Control Panel.': 'Bado hakuna bei iliyowekwa kwa mchanganyiko huu. Weka kodi, au weka bei kwenye ubao wa udhibiti.',
  'Add a property to set prices for its houses.': 'Ongeza mali ili uweke bei za nyumba zake.',
  'Properties and payment QR codes': 'Mali na misimbo ya QR ya malipo', 'No properties match': 'Hakuna mali zinazolingana',
  'Select at least one property.': 'Chagua angalau mali moja.', 'Caretaker access updated.': 'Ufikiaji wa msimamizi umesasishwa.',
  'Disable account': 'Zima akaunti', 'Cancel disable': 'Ghairi kuzima', 'No activity yet': 'Bado hakuna shughuli',
  'View the system as it was up to 2 weeks ago.': 'Tazama hali ya mfumo hadi wiki 2 zilizopita.',
  'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.', 'No payments yet': 'Bado hakuna malipo',
  'No houses yet': 'Bado hakuna nyumba', 'No properties yet': 'Bado hakuna mali',
  'All properties': 'Mali zote', 'All floors': 'Ghorofa zote', 'All types': 'Aina zote',
  'No outstanding rent': 'Hakuna kodi inayodaiwa', 'Not yet due, or part paid': 'Bado haijafika tarehe ya malipo, au imelipwa kwa sehemu',
  'Past the due date': 'Tarehe ya mwisho ya malipo imepita', 'Deducted from your net income': 'Imeondolewa kwenye mapato yako halisi',
  'Auto refresh': 'Husasishwa kiotomatiki', 'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.',
  'Collected': 'Yaliyokusanywa', 'Net after maintenance': 'Mapato halisi baada ya matengenezo',
  'No payments yet': 'Bado hakuna malipo', 'New payments will appear here the moment they arrive.': 'Malipo mapya yataonekana hapa mara tu yanapowasili.',
  'No houses yet': 'Bado hakuna nyumba', 'No properties yet': 'Bado hakuna mali',
  'Floor prices only': 'Bei za ghorofa pekee', 'Overdue rent by age': 'Kodi iliyochelewa kulingana na muda',
  '1 to 7 days': 'Siku 1 hadi 7', '8 to 30 days': 'Siku 8 hadi 30', 'Over 30 days': 'Zaidi ya siku 30',
  'Enter the total spent on maintenance.': 'Weka jumla iliyotumika kwa matengenezo.',
  'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.',
  'Nothing is outstanding for your house right now. Thank you!': 'Kwa sasa hakuna deni la nyumba yako. Asante!',
  'balance': 'salio', '(overdue)': '(imechelewa)', 'Remaining balance': 'Salio lililobaki',
  'No rent due': 'Hakuna kodi inayodaiwa', 'Paid so far': 'Iliyolipwa hadi sasa',
  'You can try again.': 'Unaweza kujaribu tena.', 'Enter your M-Pesa PIN to approve the payment. Please keep this page open.': 'Weka PIN yako ya M-Pesa ili kuthibitisha malipo. Tafadhali usifunge ukurasa huu.',
  'Name, phone and ID number are required.': 'Jina, simu na nambari ya kitambulisho vinahitajika.',
  'Please enter the tenant’s full name.': 'Tafadhali weka jina kamili la mpangaji.',
  'Please enter the tenant’s phone number.': 'Tafadhali weka nambari ya simu ya mpangaji.',
  'Please enter the tenant’s ID number.': 'Tafadhali weka nambari ya kitambulisho ya mpangaji.',
  'Edit details': 'Hariri taarifa', 'Delete property': 'Futa mali', 'Delete house': 'Futa nyumba', 'Vacate': 'Fanya nyumba iwe wazi',
  'House type': 'Aina ya nyumba', 'Floor number': 'Nambari ya ghorofa', 'Default rent (KES)': 'Kodi ya kawaida (KES)',
  'Generate QR': 'Tengeneza QR', 'Payment QR': 'QR ya malipo', 'Close': 'Funga', 'Print': 'Chapisha',
  'This is irreversible.': 'Kitendo hiki hakiwezi kutenduliwa.', 'This action is permanent.': 'Kitendo hiki hakiwezi kutenduliwa.',
  'Only delete a property after the houses are vacant and no lease history remains.': 'Futa mali tu baada ya nyumba zote kuwa wazi na historia ya upangaji kuondolewa.',
  'Only delete a house when it has no active tenant or lease history.': 'Futa nyumba tu ikiwa haina mpangaji wa sasa wala historia ya upangaji.',
  'Keep tenant': 'Mweke mpangaji', 'Yes, vacate': 'Ndiyo, fanya nyumba iwe wazi',
  'Email (optional)': 'Barua pepe (si lazima)', 'Deposit amount (KES)': 'Kiasi cha amana (KES)',
  'Leave blank if none': 'Acha wazi ikiwa hakuna', 'Move-in date': 'Tarehe ya kuhamia',
  'Rent due on day (1-28)': 'Kodi hulipwa tarehe (1-28)', 'Send reminders by': 'Tuma vikumbusho kupitia',
  'Rent fills in from your price list for the property, type and floor.': 'Kodi hujazwa kutoka kwenye orodha yako ya bei kulingana na mali, aina ya nyumba na ghorofa.',
  'SMS': 'SMS', 'Email': 'Barua pepe', 'Search name, phone, ID or house': 'Tafuta jina, simu, kitambulisho au nyumba',
  'Search house, name, phone or ID': 'Tafuta nyumba, jina, simu au kitambulisho', 'Search the logs': 'Tafuta kwenye kumbukumbu',
  'Choose a property': 'Chagua mali', 'Choose a house': 'Chagua nyumba', 'Choose your house': 'Chagua nyumba yako',
  'Select your house number': 'Chagua nambari ya nyumba yako', 'Phone number registered with your landlord': 'Nambari ya simu uliyosajili kwa mwenye nyumba',
  'Please enter the full phone number, for example 0712 345 678.': 'Tafadhali weka nambari kamili ya simu, kwa mfano 0712 345 678.',
  'Please enter a whole number of shillings, for example 5000.': 'Tafadhali weka kiasi cha shilingi kamili, kwa mfano 5000.',
  'Loading database...': 'Inapakia hifadhidata...', 'Signing in...': 'Inaingia...', 'Create account': 'Tengeneza akaunti',
  'Confirm password': 'Thibitisha nenosiri', 'Verification code': 'Msimbo wa uthibitishaji', 'Cancel': 'Ghairi',
  'Account created successfully.': 'Akaunti imetengenezwa kikamilifu.', 'An account with that email already exists.': 'Akaunti yenye barua pepe hiyo tayari ipo.',
  'That email or password is not right. Please try again.': 'Barua pepe au nenosiri si sahihi. Tafadhali jaribu tena.',
  'Tenant details updated.': 'Taarifa za mpangaji zimesasishwa.', 'Rent is fully paid': 'Kodi imelipwa kikamilifu',
  'No rent has been billed yet': 'Bado hakuna kodi iliyotozwa', 'Send a rent reminder': 'Tuma kikumbusho cha kodi',
  'Messages go out by each tenant\'s chosen channel (SMS or email).': 'Ujumbe hutumwa kupitia njia aliyochagua mpangaji (SMS au barua pepe).',
  'Each floor-specific price needs a floor number and a price. Remove the row if you do not need it.': 'Kila bei maalum ya ghorofa inahitaji nambari ya ghorofa na bei. Ondoa mstari ikiwa hauuhitaji.',
  'Set the monthly rent for each house type. These fill in automatically when you add a house or a tenant. Leave a type blank if you do not have it.': 'Weka kodi ya kila mwezi kwa kila aina ya nyumba. Bei hizi hujazwa kiotomatiki unapoongeza nyumba au mpangaji. Acha aina wazi ikiwa huna nyumba hiyo.',
  'Floor-specific prices': 'Bei maalum za ghorofa',
  'For example, 2 bedrooms on floor 3 cost more. A floor price wins over the price above.': 'Kwa mfano, nyumba ya vyumba 2 vya kulala kwenye ghorofa ya 3 inaweza kuwa ghali zaidi. Bei ya ghorofa hutumika badala ya bei ya kawaida.',
  'Add floor price': 'Ongeza bei ya ghorofa',
  'Also update the rent of vacant houses to match these prices': 'Sasisha pia kodi ya nyumba zilizo wazi ili ilingane na bei hizi',
  'Remove price': 'Ondoa bei', 'e.g. A1': 'mfano, A1', '0712 345 678': '0712 345 678',
  'landlord': 'Mwenye nyumba', 'caretaker': 'Msimamizi', 'admin': 'Msimamizi mkuu',
  'View Control Panel and financial summaries': 'Tazama ubao wa udhibiti na muhtasari wa fedha',
  'View assigned properties': 'Tazama mali alizopangiwa', 'View houses and occupancy': 'Tazama nyumba na hali ya upangaji',
  'Add houses': 'Ongeza nyumba', 'Edit house details': 'Hariri maelezo ya nyumba', 'Delete vacant houses': 'Futa nyumba zisizo na wapangaji',
  'Vacate a house and archive its tenant': 'Fanya nyumba iwe wazi na uhifadhi taarifa za mpangaji',
  'View tenant details': 'Tazama maelezo ya mpangaji', 'Add tenants': 'Ongeza wapangaji',
  'Edit tenant and deposit details': 'Hariri maelezo ya mpangaji na amana', 'Send rent reminders': 'Tuma vikumbusho vya kodi',
  'Record payments and update maintenance spend': 'Rekodi malipo na sasisha gharama za matengenezo',
  'View rent prices': 'Tazama bei za kodi', 'Change rent prices': 'Badilisha bei za kodi',
  'Open broadcast tools': 'Fungua zana za matangazo', 'Send tenant broadcasts': 'Tuma matangazo kwa wapangaji',
  'View archived tenants': 'Tazama wapangaji waliowekwa kwenye kumbukumbu', 'View activity logs': 'Tazama kumbukumbu za shughuli',
  'Activity logs': 'Kumbukumbu za shughuli', 'PAYMENT': 'MALIPO', 'UNIT': 'NYUMBA', 'SIGN-IN': 'KUINGIA',
  'by': 'na', '0712 345 678 or 0112 345 678': '0712 345 678 au 0112 345 678',
  '0712 345 678, 0112 345 678 or +44...': '0712 345 678, 0112 345 678 au +44...',
  '🛈 Account-creation protocols are restricted to the Developer/Admin.Caretakers are only added by a landlord account': '🛈 Uundaji wa akaunti umewekewa Developer/Admin pekee. Wasimamizi huongezwa na akaunti ya mwenye nyumba pekee.',
  'Tenant details updated.': 'Taarifa za mpangaji zimesasishwa.', 'Rent is fully paid': 'Kodi imelipwa kikamilifu',
  'No rent has been billed yet': 'Bado hakuna kodi iliyotozwa', 'Send a rent reminder': 'Tuma kikumbusho cha kodi',
  'Messages go out by each tenant\'s chosen channel (SMS or email).': 'Ujumbe hutumwa kupitia njia aliyochagua mpangaji (SMS au barua pepe)',
};

const patterns = [
  [/^Hi (.+), you have no rent due\.$/, (_, name) => `Habari ${name}, huna kodi inayodaiwa.`],
  [/^Hi (.+), here is your rent for house (.+)\.$/, (_, name, house) => `Habari ${name}, hii hapa taarifa ya kodi ya nyumba ${house}.`],
  [/^Receipt (.+)$/, (_, number) => `Risiti ${number}`],
  [/^Remaining balance: (.+)$/, (_, amount) => `Salio lililobaki: ${amount}`],
  [/^Showing (.+) as it was on (.+)\. Figures are rebuilt from payment and tenancy records, and cannot be edited\.$/, (_, property, date) => `Inaonyesha ${property} kama ilivyokuwa ${date}. Takwimu zimekokotolewa upya kutoka rekodi za malipo na upangaji, na haziwezi kuhaririwa.`],
  [/^Delete property (.+)\?$/, (_, name) => `Ufute mali ya ${name}?`],
  [/^Delete house (.+)\?$/, (_, number) => `Ufute nyumba ${number}?`],
  [/^Vacate house (.+)\?$/, (_, number) => `Ufanye nyumba ${number} iwe wazi?`],
  [/^Search name, phone, ID or house$/, () => 'Tafuta jina, simu, kitambulisho au nyumba'],
  [/^Search house, name, phone or ID$/, () => 'Tafuta nyumba, jina, simu au kitambulisho'],
  [/^(\d+) min ago$/, (_, count) => `Dakika ${count} zilizopita`],
  [/^(\d+) h ago$/, (_, count) => `Saa ${count} zilizopita`],
  [/^(.+) days ago$/, (_, count) => `Siku ${count} zilizopita`],
  [/^(.+) was updated\.$/, (_, name) => `${name} imesasishwa.`],
  [/^(.+) was added\. Now add its houses\.$/, (_, name) => `Mali ya ${name} imeongezwa. Sasa ongeza nyumba zake.`],
  [/^House (.+) was updated\.$/, (_, number) => `Nyumba ${number} imesasishwa.`],
  [/^House (.+) added\. It is vacant until you add a tenant\.$/, (_, number) => `Nyumba ${number} imeongezwa. Iko wazi hadi umwongeze mpangaji.`],
  [/^House (.+) was deleted\.$/, (_, number) => `Nyumba ${number} imefutwa.`],
  [/^(.+) was deleted\.$/, (_, name) => `Mali ya ${name} imefutwa.`],
  [/^(.+) was added to house (.+)\.$/, (_, name, number) => `${name} ameongezwa kwenye nyumba ${number}.`],
  [/^Edit (.+)$/, (_, name) => `Hariri ${name}`],
  [/^Payment QR: (.+)$/, (_, property) => `QR ya malipo: ${property}`],
  [/^Balance (.+) · due (.+)$/, (_, amount, date) => `Salio ${amount} · mwisho wa malipo ${date}`],
  [/^Floor (\d+): (.+)$/, (_, floor, amount) => `Ghorofa ya ${floor}: ${amount}`],
  [/^\d+ of \d+ tenants paid in full$/, (source) => source.replace(/^(\d+) of (\d+) tenants paid in full$/, 'Wapangaji $1 kati ya $2 wamelipa kikamilifu')],
  [/^\d+ occupied, \d+ vacant$/, (source) => source.replace(/^(\d+) occupied, (\d+) vacant$/, 'Zimepangishwa: $1, ziko wazi: $2')],
  [/^\d+ total units?$/, (source) => source.replace(/^(\d+) total units?$/, 'Jumla ya nyumba: $1')],
  [/^\d+ house\(s\)$/, (source) => source.replace(/^(\d+) house\(s\)$/, 'Nyumba $1')],
  [/^\d+ price\(s\) set$/, (source) => source.replace(/^(\d+) price\(s\) set$/, 'Bei zilizowekwa: $1')],
  [/^held for \d+ tenants?$/, (source) => source.replace(/^held for (\d+) tenants?$/, 'zimeshikiliwa kwa ajili ya wapangaji $1')],
  [/^(.+) still pending$/, (_, amount) => `${amount} bado inasubiri`],
  [/^Owes (.+)$/, (_, amount) => `Anadaiwa ${amount}`],
  [/^(\d+) of (\d+) tenants paid in full$/, (_, paid, total) => `Wapangaji ${paid} kati ya ${total} wamelipa kikamilifu`],
  [/^(\d+) occupied, (\d+) vacant$/, (_, occupied, vacant) => `Zimepangishwa: ${occupied}, ziko wazi: ${vacant}`],
  [/^(\d+) total units?$/, (_, count) => `Jumla ya nyumba: ${count}`],
  [/^(\d+) house\(s\)$/, (_, count) => `Nyumba ${count}`],
  [/^(\d+) price\(s\) set$/, (_, count) => `Bei zilizowekwa: ${count}`],
  [/^Payment QR: (.+)$/, (_, property) => `QR ya malipo: ${property}`],
  [/^Receipt (.+)$/, (_, number) => `Risiti ${number}`],
  [/^Remaining balance: (.+)$/, (_, amount) => `Salio lililobaki: ${amount}`],
  [/^House (.+) is now vacant\. (.+)'s details were moved to Archives and will be deleted on (.+)\.$/, (_, number, tenant, date) => `Nyumba ${number} sasa iko wazi. Taarifa za ${tenant} zimehamishwa kwenye Kumbukumbu na zitafutwa tarehe ${date}.`],
  [/^Unpaid rent of (.+) was noted in the archive\.$/, (_, amount) => `Kodi isiyolipwa ya ${amount} imeandikwa kwenye kumbukumbu.`],
  [/^Delivered to (\d+) of (\d+) tenants\.$/, (_, sent, total) => `Ujumbe umefika kwa wapangaji ${sent} kati ya ${total}.`],
  [/^(.+) was paid, refund may be due$/, (_, amount) => `${amount} ililipwa; huenda ikahitaji kurejeshwa`],
  [/^(.+) was never paid$/, (_, amount) => `${amount} haikulipwa kamwe`],
  [/^Net income · (.+)$/, (_, month) => `Mapato halisi · ${month}`],
  [/^(.+) collected - (.+) maintenance$/, (_, collected, maintenance) => `${collected} zimekusanywa - ${maintenance} matengenezo`],
  [/^(.+) collected - (.+) maintenance = (.+)$/, (_, collected, maintenance, net) => `${collected} zimekusanywa - ${maintenance} matengenezo = ${net} halisi`],
  [/^(.+) house$/, (_, count) => `Nyumba ${count}`],
  [/^(.+) houses$/, (_, count) => `Nyumba ${count}`],
  [/^(.+) price set$/, (_, count) => `Bei ${count} imewekwa`],
  [/^(.+) prices set$/, (_, count) => `Bei ${count} zimewekwa`],
  [/^Enter the total spent on maintenance in (.+)\. It is deducted from rent collected to give your net income\.$/, (_, month) => `Weka jumla iliyotumika kwa matengenezo katika ${month}. Kiasi hiki huondolewa kwenye kodi iliyokusanywa ili kupata mapato halisi.`],
  [/^Generate QR for (.+)$/, (_, property) => `Tengeneza QR ya ${property}`],
  [/^(.+)y (.+)m$/, (_, years, months) => `Miaka ${years}, miezi ${months}`],
  [/^(.+) and all of its saved house records will be removed\.$/, (_, property) => `${property} na rekodi zote za nyumba zake zilizohifadhiwa zitaondolewa.`],
  [/^(.+) will be permanently removed from this property\.$/, (_, house) => `${house} itaondolewa kabisa kwenye mali hii.`],
  [/^(.+) will be removed from this house and it will become vacant straight away\.$/, (_, tenant) => `${tenant} ataondolewa kwenye nyumba hii na itakuwa wazi mara moja.`],
  [/^(\d+) days?$/, (_, count) => `Siku ${count}`],
  [/^(\d+) hand-picked tenant\(s\)$/, (_, count) => `Wapangaji ${count} waliochaguliwa`],
  [/^floor (.+)$/, (_, floor) => `ghorofa ya ${floor}`],
  [/^deposit (.+)$/, (_, status) => `amana: ${translateSource(status, 'sw')}`],
  [/^rent (.+)$/, (_, status) => `kodi: ${translateSource(status, 'sw')}`],
  [/^all tenants$/, () => 'wapangaji wote'],
  [/^(\d+) tenant\(s\) will receive this \((.+)\)\.$/, (_, count, audience) => `Wapangaji ${count} watapokea ujumbe huu (${audience}).`],
  [/^Message sent to (\d+) tenant\(s\)\.$/, (_, count) => `Ujumbe umetumwa kwa wapangaji ${count}.`],
  [/^Sent to (\d+) of (\d+)\. (\d+) could not be reached\.$/, (_, sent, total, failed) => `Ujumbe umetumwa kwa wapokeaji ${sent} kati ya ${total}. Wapokeaji ${failed} hawakuweza kufikiwa.`],
  [/^Pay KES (.+)$/, (_, amount) => `Lipa KES ${amount}`],
  [/^Price list: (.+) for this property, type and floor\.$/, (_, amount) => `Orodha ya bei: ${amount} kwa mali, aina ya nyumba na ghorofa hii.`],
  [/^Prices: (.+)$/, (_, property) => `Bei: ${property}`],
  [/^Prices saved for (.+)\.(?: (\d+) vacant house\(s\) updated\.)?$/, (_, property, count) => `Bei za ${property} zimehifadhiwa.${count ? ` Nyumba ${count} zilizo wazi zimesasishwa.` : ''}`],
  [/^Disable (.+)'s account\? They will lose access immediately\.$/, (_, name) => `Uzime akaunti ya ${name}? Atapoteza ufikiaji mara moja.`],
  [/^(\d+) tenant(s)? will receive this \((.+)\)\.$/, (_, count, _plural, audience) => `Wapangaji ${count} watapokea ujumbe huu (${audience}).`],
  [/^It will go to (\d+) tenant(s)? \((.+)\)\.$/, (_, count, _plural, audience) => `Ujumbe utatumwa kwa wapangaji ${count} (${audience}).`],
  [/^Message sent to (\d+) tenant(s)?\.$/, (_, count) => `Ujumbe umetumwa kwa wapangaji ${count}.`],
  [/^(.+) houses$/, (_, type) => `Nyumba za ${translateSource(type, 'sw')}`],
  [/^rent (paid|not fully paid|overdue|pending|part paid)$/, (_, status) => `kodi ${translateSource(status, 'sw').toLowerCase()}`],
  [/^(.+) \(floor (.+)\)$/, (_, unit, floor) => `${unit} (ghorofa ${floor})`],
  [/^Enter the total spent on maintenance in (.+)\. It is deducted from rent collected to give your net income\.$/, (_, month) => `Weka jumla iliyotumika kwa matengenezo katika ${month}. Kiasi hiki huondolewa kwenye kodi iliyokusanywa ili kupata mapato halisi.`],
  [/^Generate QR for (.+)$/, (_, property) => `Tengeneza QR ya ${property}`],
  [/^(.+)y (.+)m$/, (_, years, months) => `Miaka ${years}, miezi ${months}`],
  [/^(.+) and all of its saved house records will be removed\.$/, (_, property) => `${property} na rekodi zote za nyumba zake zilizohifadhiwa zitaondolewa.`],
  [/^(.+) will be permanently removed from this property\.$/, (_, house) => `${house} itaondolewa kabisa kwenye mali hii.`],
  [/^(.+) will be removed from this house and it will become vacant straight away\.$/, (_, tenant) => `${tenant} ataondolewa kwenye nyumba hii na itakuwa wazi mara moja.`],
  [/^(\d+) days?$/, (_, count) => `Siku ${count}`],
  [/^(\d+) hand-picked tenant(s)?$/, (_, count) => `Wapangaji ${count} waliochaguliwa`],
  [/^floor (.+)$/, (_, floor) => `ghorofa ya ${floor}`],
  [/^deposit (.+)$/, (_, status) => `amana: ${translateSource(status, 'sw')}`],
  [/^rent (.+)$/, (_, status) => `kodi: ${translateSource(status, 'sw')}`],
  [/^all tenants$/, () => 'wapangaji wote'],
  [/^Delivered to (\d+) of (\d+) tenants\.$/, (_, sent, total) => `Ujumbe umefika kwa wapangaji ${sent} kati ya ${total}.`],
];

export const translations = {
  en: {
    controlPanel: 'Control Panel', units: 'Units', tenants: 'Tenants', send: 'Send', archive: 'Archive',
    logs: 'Logs', allProperties: 'All properties', panel: 'Panel', refresh: 'Refresh',
    pullingResources: 'Pulling resources', showing: 'Showing', backToToday: 'Back to today',
    netIncome: 'Net income', rentCollected: 'Rent collected', maintenanceSpend: 'Maintenance spend',
    update: 'Update', pending: 'Pending', overdue: 'Overdue', occupancy: 'Occupancy', deposits: 'Deposits',
    paidUp: 'Paid up', incomeLast6Months: 'Income, last 6 months', payments: 'Payments', live: 'Live',
    offline: 'Offline', history: 'History', housesByType: 'Houses by type', addHouse: 'Add house',
    prices: 'Prices', overdueRent: 'Overdue rent by age', signOut: 'Sign out', addProperty: 'Add property',
    refreshUpdated: 'Control Panel is up to date.', property: 'Property', all: 'All', houses: 'Houses',
    pleaseEnter: 'Please enter', filter: 'Filter', english: 'English', swahili: 'Swahili',
  },
  sw: {
    controlPanel: 'Ubao wa udhibiti', units: 'Nyumba', tenants: 'Wapangaji', send: 'Tuma', archive: 'Kumbukumbu',
    logs: 'Kumbukumbu za shughuli', allProperties: 'Mali zote', panel: 'Ubao', refresh: 'Onyesha upya',
    pullingResources: 'Inapakia data', showing: 'Inaonyesha', backToToday: 'Rudi leo', netIncome: 'Mapato halisi',
    rentCollected: 'Kodi iliyokusanywa', maintenanceSpend: 'Gharama za matengenezo', update: 'Sasisha',
    pending: 'Inasubiri', overdue: 'Imechelewa', occupancy: 'Kiwango cha upangaji', deposits: 'Amana',
    paidUp: 'Imelipwa kikamilifu', incomeLast6Months: 'Mapato ya miezi 6 iliyopita', payments: 'Malipo',
    live: 'Moja kwa moja', offline: 'Haijaunganishwa', history: 'Historia', housesByType: 'Nyumba kulingana na aina',
    addHouse: 'Ongeza nyumba', prices: 'Bei', overdueRent: 'Kodi iliyochelewa kulingana na muda',
    signOut: 'Toka', addProperty: 'Ongeza mali', refreshUpdated: 'Ubao wa udhibiti umesasishwa.',
    property: 'Mali', all: 'Zote', houses: 'Nyumba', pleaseEnter: 'Tafadhali weka', filter: 'Chuja',
    english: 'Kiingereza', swahili: 'Kiswahili', ...swText,
  },
};

const textNodes = new WeakMap();
const attributeValues = new WeakMap();

export function getLanguage() {
  return lang.value;
}

export function setLanguage(value) {
  const next = ['en', 'sw'].includes(value) ? value : 'en';
  lang.value = next;
  if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, next);
  if (typeof document !== 'undefined') document.documentElement.lang = next;
  return next;
}

export function useLanguage() {
  return lang;
}

export function t(key, locale = lang.value) {
  if (locale === 'en') return translations.en[key] ?? key;
  return translations.sw[key] ?? findCaseInsensitive(key) ?? translations.en[key] ?? key;
}

function findCaseInsensitive(source) {
  const key = Object.keys(swText).find((candidate) => candidate.toLocaleLowerCase() === String(source).toLocaleLowerCase());
  return key ? swText[key] : undefined;
}

function translateSource(source, locale) {
  if (locale === 'en') return source;
  const trimmed = source.trim();
  if (!trimmed) return source;
  const leading = source.match(/^\s*/)?.[0] ?? '';
  const trailing = source.match(/\s*$/)?.[0] ?? '';
  const exact = translations.sw[trimmed];
  if (exact) return `${leading}${exact}${trailing}`;
  const caseInsensitive = findCaseInsensitive(trimmed);
  if (caseInsensitive) return `${leading}${caseInsensitive}${trailing}`;
  for (const [pattern, render] of patterns) {
    const match = trimmed.match(pattern);
    if (match) return `${leading}${render(...match)}${trailing}`;
  }
  return source;
}

function translateTextNode(node) {
  let state = textNodes.get(node);
  if (!state || node.nodeValue !== state.output) state = { source: node.nodeValue, output: node.nodeValue };
  const translated = translateSource(state.source, lang.value);
  if (node.nodeValue !== translated) node.nodeValue = translated;
  textNodes.set(node, { source: state.source, output: translated });
}

function translateAttributes(element) {
  const attrs = ['aria-label', 'aria-description', 'title', 'placeholder'];
  let values = attributeValues.get(element);
  if (!values) values = new Map();
  for (const name of attrs) {
    if (!element.hasAttribute(name)) continue;
    const current = element.getAttribute(name);
    let state = values.get(name);
    if (!state || current !== state.output) state = { source: current, output: current };
    const translated = translateSource(state.source, lang.value);
    if (current !== translated) element.setAttribute(name, translated);
    values.set(name, { source: state.source, output: translated });
  }
  attributeValues.set(element, values);
}

export function localizeTree(root) {
  if (!root || typeof document === 'undefined') return;
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root);
    return;
  }
  if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) translateTextNode(node);
  if (root.querySelectorAll) {
    for (const element of root.querySelectorAll('*')) translateAttributes(element);
  }
}

if (typeof document !== 'undefined') document.documentElement.lang = lang.value;
