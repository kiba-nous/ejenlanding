/**
 * Homepage FAQ.
 *
 * Questions are the ones first-time filers actually ask on WhatsApp, so
 * answering them here saves a round trip and gives search engines real
 * content to index.
 */

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: Record<'bm' | 'en', FaqItem[]> = {
  bm: [
    {
      q: 'Saya perlu fail cukai ke?',
      a: 'Jika pendapatan tahunan anda melebihi RM34,000 selepas potongan KWSP (lebih kurang RM2,833 sebulan), anda wajib mendaftar dan memfailkan cukai pendapatan. Jika anda sudah ada nombor cukai, anda perlu fail setiap tahun walaupun tiada cukai perlu dibayar.',
    },
    {
      q: 'Apa beza Borang BE dan Borang B?',
      a: 'Borang BE untuk individu yang hanya ada pendapatan penggajian. Borang B untuk individu yang ada pendapatan perniagaan, termasuk freelance, e-hailing atau jualan online, walaupun anda juga makan gaji.',
    },
    {
      q: 'Bila tarikh akhir hantar Borang BE dan Borang B?',
      a: 'Tarikh akhir e-Filing ialah 30 April untuk Borang BE dan 30 Jun untuk Borang B, bagi pendapatan tahun sebelumnya. Fail lewat boleh dikenakan penalti oleh LHDN, jadi lebih baik sediakan dokumen lebih awal.',
    },
    {
      q: 'Apa dokumen yang saya perlu sediakan?',
      a: 'Untuk pekerja bergaji: Penyata EA daripada majikan dan resit pelepasan (insurans, perubatan, buku, gaya hidup dan lain-lain). Untuk perniagaan: rekod jualan, perbelanjaan dan penyata bank. Tidak lengkap pun tidak mengapa, kami akan bantu susun.',
    },
    {
      q: 'Berapa lama proses pemfailan?',
      a: 'Biasanya Borang BE siap dalam 1 hingga 3 hari bekerja selepas dokumen lengkap diterima. Borang B dan cukai syarikat bergantung kepada kerumitan rekod, selalunya 5 hingga 10 hari bekerja. Kami maklumkan anggaran masa bersama sebut harga.',
    },
    {
      q: 'Siapa yang uruskan pemfailan saya, dan atas nama siapa?',
      a: 'eCukai ialah platform. Kami susun dokumen dan uruskan proses, manakala semakan dibuat oleh profesional cukai. Kes yang lebih kompleks dikendalikan bersama rakan ejen cukai berdaftar LHDN dengan pengalaman lebih 30 tahun. Anda boleh pilih untuk hantar borang atas nama anda sendiri melalui MyTax, atau melalui ejen. Kedua-duanya dibincangkan sebelum penghantaran.',
    },
    {
      q: 'Bagaimana cara bayar dan berapa kosnya?',
      a: 'Kami sebut harga dahulu melalui WhatsApp berdasarkan kes anda. Harga bermula dari RM1,950 setiap tahun taksiran dan bergantung kepada kerumitan rekod anda. Anda hanya bayar selepas bersetuju dengan sebut harga, tiada caj tersembunyi.',
    },
    {
      q: 'Boleh saya fail cukai sendiri?',
      a: 'Boleh. Jika kes anda mudah, e-book panduan Borang BE (RM25) atau Borang B (RM29) menerangkan setiap langkah dengan contoh pengiraan. Jika mahu semakan untuk kes anda sendiri, tempah konsultasi 60 minit bersama profesional cukai pada RM149.',
    },
  ],
  en: [
    {
      q: 'Do I need to file taxes?',
      a: 'If your annual income exceeds RM34,000 after EPF deductions (roughly RM2,833 a month), you are required to register and file income tax. If you already have a tax number, you must file every year even if no tax is payable.',
    },
    {
      q: 'What is the difference between Borang BE and Borang B?',
      a: 'Borang BE is for individuals with employment income only. Borang B is for individuals with any business income, including freelance, e-hailing or online sales, even if you are also salaried.',
    },
    {
      q: 'When are the Borang BE and Borang B deadlines?',
      a: 'The e-Filing deadline is 30 April for Borang BE and 30 June for Borang B, for the previous year’s income. Late filing can draw an LHDN penalty, so it pays to get your documents ready early.',
    },
    {
      q: 'What documents do I need?',
      a: 'Salaried: your EA statement from your employer and receipts for reliefs (insurance, medical, books, lifestyle and so on). Business: sales and expense records plus bank statements. Incomplete is fine, we will help you organise them.',
    },
    {
      q: 'How long does filing take?',
      a: 'Borang BE is usually done within 1 to 3 working days once your documents are in. Borang B and corporate returns depend on the state of your records, often 5 to 10 working days. We confirm the estimate with your quote.',
    },
    {
      q: 'Who handles my filing, and under whose name?',
      a: 'eCukai is a platform. We organise your documents and run the process, while the review is done by a tax professional. More complex cases are handled together with a partner LHDN-registered tax agent with over 30 years of experience. You can choose to submit under your own name through MyTax, or through the agent. Either way, it is agreed before submission.',
    },
    {
      q: 'How do I pay and what does it cost?',
      a: 'We quote first on WhatsApp based on your case. Fees start from RM1,950 per year of assessment and depend on how complex your records are. You only pay after agreeing to the quote, with no hidden charges.',
    },
    {
      q: 'Can I file my taxes myself?',
      a: 'Yes. If your case is simple, the Borang BE (RM25) or Borang B (RM29) e-book walks you through every step with a worked example. If you want your own case reviewed, book a 60-minute consultation with a tax professional for RM149.',
    },
  ],
};
