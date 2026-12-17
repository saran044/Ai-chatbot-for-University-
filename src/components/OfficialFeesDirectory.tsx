import React, { useState } from 'react';
import { 
  CreditCard, 
  Building2, 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Receipt, 
  ExternalLink,
  ChevronRight,
  Calculator,
  BedDouble,
  Utensils,
  Shield,
  Clock,
  Home,
  Check,
  Info
} from 'lucide-react';

interface OfficialFeesDirectoryProps {
  onAskAI: (prompt: string) => void;
}

export const OfficialFeesDirectory: React.FC<OfficialFeesDirectoryProps> = ({ onAskAI }) => {
  const [activeTab, setActiveTab] = useState<'programs' | 'hostel' | 'refund' | 'payment'>('programs');
  const [selectedDegree, setSelectedDegree] = useState<'All' | 'B.Tech' | 'Management' | 'Law' | 'Architecture' | 'Aviation' | 'Science & Tech'>('All');

  // Interactive Hostel Calculator State
  const [calcHostelGender, setCalcHostelGender] = useState<'boys' | 'girls'>('boys');
  const [calcRoomIndex, setCalcRoomIndex] = useState<number>(2); // Default to Non-AC 2-sharing

  const engineeringFees = [
    {
      name: 'B.Tech Computer Science & Engineering',
      specialization: 'AI & Machine Learning / Data Science / Cyber Security / Cloud Computing',
      tuitionPerYear: '₹2,60,000 – ₹2,95,000',
      totalFourYears: '₹10.40L – ₹11.80L',
      oneTimeDeposit: '₹25,000 (₹5k refundable)',
      category: 'B.Tech'
    },
    {
      name: 'B.Tech Aeronautical Engineering',
      specialization: 'Avionics / Aircraft Structural Design / Flight Dynamics / Aerodynamics',
      tuitionPerYear: '₹2,75,000 – ₹3,00,000',
      totalFourYears: '₹11.00L – ₹12.00L',
      oneTimeDeposit: '₹25,000 (₹5k refundable)',
      category: 'B.Tech'
    },
    {
      name: 'B.Tech Aerospace Engineering',
      specialization: 'Space Dynamics / Satellite Propulsion / Rocketry / Cubesat Tech',
      tuitionPerYear: '₹2,75,000 – ₹3,00,000',
      totalFourYears: '₹11.00L – ₹12.00L',
      oneTimeDeposit: '₹25,000 (₹5k refundable)',
      category: 'B.Tech'
    },
    {
      name: 'B.Tech Robotics & Artificial Intelligence',
      specialization: 'Mechatronics / Autonomous Systems / Industrial IoT / Robot Vision',
      tuitionPerYear: '₹2,10,000 – ₹2,35,000',
      totalFourYears: '₹8.40L – ₹9.40L',
      oneTimeDeposit: '₹20,000 (₹5k refundable)',
      category: 'B.Tech'
    },
    {
      name: 'B.Tech Electronics & Communication (ECE)',
      specialization: 'VLSI Design / Embedded Systems / 5G & Wireless Networks / IoT',
      tuitionPerYear: '₹1,95,000 – ₹2,15,000',
      totalFourYears: '₹7.80L – ₹8.60L',
      oneTimeDeposit: '₹20,000 (₹5k refundable)',
      category: 'B.Tech'
    },
    {
      name: 'B.Tech Mechanical / Civil / EEE / Automobile',
      specialization: 'Electric Vehicles / Smart Infrastructure / Renewable Energy / Automation',
      tuitionPerYear: '₹1,50,000 – ₹1,75,000',
      totalFourYears: '₹6.00L – ₹7.00L',
      oneTimeDeposit: '₹15,000 (₹5k refundable)',
      category: 'B.Tech'
    },
    {
      name: 'B.Arch (Architecture - 5 Years)',
      specialization: 'COA Approved / Sustainable Urban Planning / Interior Architecture / BIM',
      tuitionPerYear: '₹2,60,000',
      totalFourYears: '₹13.00 Lakhs (5 Yrs)',
      oneTimeDeposit: '₹25,000 (₹5k refundable)',
      category: 'Architecture'
    },
    {
      name: 'B.Des (Design - Interior / Fashion / Communication)',
      specialization: 'User Experience (UX) / Interior Architecture / Fashion Styling (4 Yrs)',
      tuitionPerYear: '₹1,75,000',
      totalFourYears: '₹7.00 Lakhs (4 Yrs)',
      oneTimeDeposit: '₹20,000 (₹5k refundable)',
      category: 'Architecture'
    },
    {
      name: 'MBA (Master of Business Administration)',
      specialization: 'Aviation Management / Business Analytics / FinTech / Dual Major (2 Yrs)',
      tuitionPerYear: '₹2,40,000',
      totalFourYears: '₹4.80 Lakhs (2 Yrs)',
      oneTimeDeposit: '₹20,000',
      category: 'Management'
    },
    {
      name: 'BBA (Aviation / Logistics / Business Analytics)',
      specialization: 'IATA Integrated / Airport Operations / Global Supply Chain (3 Yrs)',
      tuitionPerYear: '₹1,15,000 – ₹1,35,000',
      totalFourYears: '₹3.45L – ₹4.05L (3 Yrs)',
      oneTimeDeposit: '₹15,000',
      category: 'Management'
    },
    {
      name: 'B.A. LL.B (Hons) / B.B.A. LL.B (Hons)',
      specialization: 'BCI Approved / Corporate Law / Cyber Law / IPR & Constitutional Law (5 Yrs)',
      tuitionPerYear: '₹2,00,000',
      totalFourYears: '₹10.00 Lakhs (5 Yrs)',
      oneTimeDeposit: '₹20,000',
      category: 'Law'
    },
    {
      name: 'LL.B (3 Years Graduate Law) / LL.M (1 & 2 Years)',
      specialization: 'Commercial Law / Criminal Law / International Trade Law',
      tuitionPerYear: '₹1,20,000 – ₹1,65,000',
      totalFourYears: '₹2.40L – ₹4.95L',
      oneTimeDeposit: '₹15,000',
      category: 'Law'
    },
    {
      name: 'B.Sc Aircraft Maintenance Engineering (AME)',
      specialization: 'DGCA Compliant AME Modules / Airframe & Jet Powerplant Practical Training',
      tuitionPerYear: '₹1,60,000 – ₹1,80,000',
      totalFourYears: '₹4.80L – ₹5.40L (3 Yrs)',
      oneTimeDeposit: '₹20,000',
      category: 'Aviation'
    },
    {
      name: 'B.Sc Aviation (Pilot Training Option) / Avionics',
      specialization: 'Air Traffic Control / Commercial Pilot Ground School / Flight Simulation',
      tuitionPerYear: '₹1,75,000',
      totalFourYears: '₹5.25 Lakhs (3 Yrs)',
      oneTimeDeposit: '₹20,000',
      category: 'Aviation'
    },
    {
      name: 'BCA / B.Sc Computer Science & Data Analytics',
      specialization: 'Cloud Technologies / Full Stack Dev / AI & Data Science (3 Yrs)',
      tuitionPerYear: '₹95,000 – ₹1,15,000',
      totalFourYears: '₹2.85L – ₹3.45L (3 Yrs)',
      oneTimeDeposit: '₹15,000',
      category: 'Science & Tech'
    },
    {
      name: 'MCA (Master of Computer Applications - 2 Years)',
      specialization: 'AI Systems / Cloud Computing / Enterprise Application Development',
      tuitionPerYear: '₹1,25,000',
      totalFourYears: '₹2.50 Lakhs (2 Yrs)',
      oneTimeDeposit: '₹15,000',
      category: 'Science & Tech'
    },
    {
      name: 'M.Tech (Aeronautical / Structural / Autonomous Systems)',
      specialization: 'GATE / Merit / Industry-sponsored research programs (2 Yrs)',
      tuitionPerYear: '₹1,10,000 – ₹1,35,000',
      totalFourYears: '₹2.20L – ₹2.70L (2 Yrs)',
      oneTimeDeposit: '₹15,000',
      category: 'B.Tech'
    }
  ];

  // Official HITS Hostel Tiers (hindustanuniv.ac.in Verified)
  const hostelTiers = [
    {
      type: 'Non-AC Dormitory / 4-Sharing',
      occupancy: '4-Sharing / Dormitory',
      bath: 'Common Washroom Block',
      hostelBlocks: 'Venus (Boys) / Kasturba (Girls)',
      annualFeeNum: 97500,
      annualFee: '₹97,500',
      messIncluded: true,
      cautionDeposit: '₹5,000 (Refundable)',
      registrationFee: '₹1,500 (One-time)',
      popular: false,
      features: [
        'Hygienic 4-meal North & South Indian buffet (Veg & Non-Veg)',
        '24/7 High-speed campus Wi-Fi & power backup',
        'Solar hot water & shared laundry facilities',
        'CCTV surveillance & biometric turnstile check-in'
      ]
    },
    {
      type: 'Non-AC 3-Sharing (Attached Bath)',
      occupancy: 'Triple Sharing',
      bath: 'Attached Private Bathroom',
      hostelBlocks: 'Venus (Boys) / Kasturba (Girls)',
      annualFeeNum: 112000,
      annualFee: '₹1,12,000',
      messIncluded: true,
      cautionDeposit: '₹5,000 (Refundable)',
      registrationFee: '₹1,500 (One-time)',
      popular: false,
      features: [
        'Dedicated wardrobe, study table & bookshelf per student',
        'Attached ensuite bathroom with modern fixtures',
        'Multi-cuisine dining hall with evening high tea & snacks',
        'Round-the-clock medical care & Hindustan Health Centre access'
      ]
    },
    {
      type: 'Non-AC 2-Sharing (Attached Bath)',
      occupancy: 'Double Sharing',
      bath: 'Attached Ensuite Bath',
      hostelBlocks: 'Jupiter / Venus (Boys) • Kasturba (Girls)',
      annualFeeNum: 125000,
      annualFee: '₹1,25,000',
      messIncluded: true,
      cautionDeposit: '₹5,000 (Refundable)',
      registrationFee: '₹1,500 (One-time)',
      popular: true,
      features: [
        'Spacious twin-sharing room with natural ventilation',
        'Attached private washroom with hot water supply',
        'Nutritious buffet dining with weekend special feasts',
        'Access to campus gym, recreation lounges & indoor sports'
      ]
    },
    {
      type: 'AC 3-Sharing Deluxe (Attached Bath)',
      occupancy: 'Triple Sharing with AC',
      bath: 'Attached Modern Bath',
      hostelBlocks: 'Jupiter (Boys) / Susan (Girls)',
      annualFeeNum: 148000,
      annualFee: '₹1,48,000',
      messIncluded: true,
      cautionDeposit: '₹5,000 (Refundable)',
      registrationFee: '₹1,500 (One-time)',
      popular: false,
      features: [
        'Individual energy-efficient split AC unit',
        'Attached modern bathroom with solar geyser',
        'Daily housekeeping and weekly linen change service',
        'Buffet dining + evening snacks and extended Wi-Fi bandwidth'
      ]
    },
    {
      type: 'AC 2-Sharing Deluxe Attached',
      occupancy: 'Double Sharing with AC',
      bath: 'Attached Premium Bath',
      hostelBlocks: 'Jupiter International (Boys) / Susan Hostel (Girls)',
      annualFeeNum: 175000,
      annualFee: '₹1,75,000',
      messIncluded: true,
      cautionDeposit: '₹5,000 (Refundable)',
      registrationFee: '₹1,500 (One-time)',
      popular: true,
      features: [
        'Climate-controlled luxury living with ergonomic study setup',
        'Attached premium bathroom with modern sanitary fittings',
        'Dedicated housekeeping, laundry tokens & ironing room access',
        'Complimentary gym membership and sports complex access'
      ]
    },
    {
      type: 'AC Single Occupancy / Executive Suite',
      occupancy: 'Single Private Room',
      bath: 'Attached Luxury Bath',
      hostelBlocks: 'Jupiter International (Boys) / Susan Executive (Girls)',
      annualFeeNum: 215000,
      annualFee: '₹2,15,000',
      messIncluded: true,
      cautionDeposit: '₹5,000 (Refundable)',
      registrationFee: '₹1,500 (One-time)',
      popular: false,
      features: [
        'Complete privacy, sound-insulated quiet study environment',
        'Executive furniture, large wardrobe, mini refrigerator provision',
        'Special dining counter privileges and evening room delivery option',
        'Priority maintenance & dedicated high-speed optical fiber Wi-Fi'
      ]
    }
  ];

  const selectedCalcTier = hostelTiers[calcRoomIndex] || hostelTiers[0];
  const calcTotalFirstYear = selectedCalcTier.annualFeeNum + 1500 + 5000;
  const calcSemSplit = Math.round(selectedCalcTier.annualFeeNum / 2);

  const refundSlabs = [
    {
      percentage: '100% Refund',
      deduction: 'Max ₹1,000 processing fee',
      timeline: '15 days or more before the officially notified commencement date',
      status: 'Full Return'
    },
    {
      percentage: '90% Refund',
      deduction: '10% of total tuition fee',
      timeline: 'Less than 15 days before the formally notified last date of admission',
      status: 'Early Notice'
    },
    {
      percentage: '80% Refund',
      deduction: '20% of total tuition fee',
      timeline: '15 days or less after the officially notified last date of admission',
      status: 'Post Start (<= 15 Days)'
    },
    {
      percentage: '50% Refund',
      deduction: '50% of total tuition fee',
      timeline: 'Between 16 to 30 days after the formally notified last date of admission',
      status: 'Post Start (16-30 Days)'
    },
    {
      percentage: '0% Refund',
      deduction: 'Only Caution Deposit refunded',
      timeline: 'More than 30 days after the formally notified last date of admission',
      status: 'After 30 Days'
    }
  ];

  const filteredCourses = selectedDegree === 'All' 
    ? engineeringFees 
    : engineeringFees.filter(c => c.category === selectedDegree);

  return (
    <div id="official-fees-section" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
            <Receipt className="w-4 h-4" />
            <span>Official University Financials • Updated 2025–26</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1 tracking-tight">
            HITS College & Hostel Fee Structure
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Verified fee schedule for academic programs, on-campus residential hostels (Jupiter, Venus, Kasturba, Susan), mess dining, and UGC refund norms.
          </p>
        </div>

        {/* Quick Action Button */}
        <button
          onClick={() => onAskAI('Give me a detailed breakdown of B.Tech CSE and Hostel room fees with scholarship options at HITS Chennai.')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-50 text-orange-700 hover:bg-orange-100 font-semibold text-xs transition-colors shrink-0 self-start md:self-auto border border-orange-200"
        >
          <Sparkles className="w-4 h-4 text-orange-600" />
          <span>Ask AI Fee Estimator</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-100">
        <button
          onClick={() => setActiveTab('programs')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeTab === 'programs'
              ? 'bg-slate-950 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5 text-orange-400" />
          <span>Program Tuition Fees</span>
        </button>
        <button
          onClick={() => setActiveTab('hostel')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeTab === 'hostel'
              ? 'bg-orange-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Hostel & Mess Tariff (Latest)</span>
        </button>
        <button
          onClick={() => setActiveTab('refund')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeTab === 'refund'
              ? 'bg-slate-950 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>UGC Refund Policy</span>
        </button>
        <button
          onClick={() => setActiveTab('payment')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeTab === 'payment'
              ? 'bg-slate-950 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Receipt className="w-3.5 h-3.5 text-cyan-400" />
          <span>ERP Payment Modes</span>
        </button>
      </div>

      {/* Tab 1: Program Tuition Fees */}
      {activeTab === 'programs' && (
        <div className="space-y-5">
          {/* Degree Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(['All', 'B.Tech', 'Management', 'Law', 'Architecture', 'Aviation', 'Science & Tech'] as const).map((deg) => (
              <button
                key={deg}
                onClick={() => setSelectedDegree(deg)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shrink-0 ${
                  selectedDegree === deg
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {deg}
              </button>
            ))}
          </div>

          {/* Fees Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="p-3.5">Degree & Specialization</th>
                  <th className="p-3.5">Annual Tuition</th>
                  <th className="p-3.5">Est. Total Course Fee</th>
                  <th className="p-3.5">One-time / Deposit</th>
                  <th className="p-3.5 text-right">Inquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {filteredCourses.map((c, idx) => (
                  <tr key={idx} className="hover:bg-orange-50/30 transition-colors">
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900 text-sm">{c.name}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{c.specialization}</div>
                    </td>
                    <td className="p-3.5 font-bold text-orange-600">
                      {c.tuitionPerYear}
                    </td>
                    <td className="p-3.5 text-slate-700">
                      {c.totalFourYears}
                    </td>
                    <td className="p-3.5 text-slate-600">
                      {c.oneTimeDeposit}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => onAskAI(`What is the complete fee structure, installment dates, and merit scholarships for ${c.name} at HITS Chennai?`)}
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-[11px] text-slate-500 bg-slate-50 p-3.5 rounded-lg border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span>* Fees include academic tuition, library, and laboratory charges. Exam fees and university bus pass are billed separately.</span>
            <span className="font-semibold text-orange-600 shrink-0">Official Source: HITS University Academic Bulletin</span>
          </div>
        </div>
      )}

      {/* Tab 2: Hostel & Mess Tariff */}
      {activeTab === 'hostel' && (
        <div className="space-y-6">
          {/* Hostel Overview Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black shrink-0 text-sm">
                BOYS
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Jupiter & Venus Hostels (Boys Blocks)</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Jupiter is the flagship International Hostel featuring AC Suites, Deluxe Twin sharing, high-speed Wi-Fi, and recreation rooms. Venus offers AC & Non-AC 2, 3, and 4-sharing accommodation.
                </p>
                <div className="mt-2 text-[11px] font-semibold text-blue-700 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Gate Curfew: 8:30 PM (Biometric Turnstile)</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-rose-600 text-white flex items-center justify-center font-black shrink-0 text-sm">
                GIRLS
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Kasturba & Susan Hostels (Girls Blocks)</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Susan Hostel features modern AC Deluxe & Executive suites with attached baths. Kasturba Hostel provides comfortable Non-AC & AC triple and twin sharing with 24/7 female warden security.
                </p>
                <div className="mt-2 text-[11px] font-semibold text-rose-700 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Gate Curfew: 7:30 PM (Library extension till 9:30 PM)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Calculator Box */}
          <div className="border border-orange-200 rounded-2xl bg-gradient-to-br from-orange-50/60 via-amber-50/40 to-white p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-orange-600" />
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Interactive HITS Hostel Fee Estimator (2025–26)
                </h3>
              </div>
              <span className="text-[11px] font-bold text-orange-700 bg-orange-100 px-2.5 py-1 rounded-full self-start sm:self-auto">
                Official ERP Rate Calculator
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Controls */}
              <div className="lg:col-span-7 space-y-4">
                {/* Gender / Block Selector */}
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    1. Select Student Gender & Block
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setCalcHostelGender('boys')}
                      className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                        calcHostelGender === 'boys'
                          ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>Boys (Jupiter / Venus)</span>
                    </button>
                    <button
                      onClick={() => setCalcHostelGender('girls')}
                      className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                        calcHostelGender === 'girls'
                          ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>Girls (Kasturba / Susan)</span>
                    </button>
                  </div>
                </div>

                {/* Room Tier Selector */}
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    2. Select Room Configuration & Tariff
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {hostelTiers.map((tier, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCalcRoomIndex(idx)}
                        className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                          calcRoomIndex === idx
                            ? 'bg-orange-600 border-orange-600 text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-orange-300'
                        }`}
                      >
                        <div className="font-bold">{tier.type}</div>
                        <div className={`text-[11px] mt-0.5 ${calcRoomIndex === idx ? 'text-orange-100' : 'text-slate-500'}`}>
                          {tier.annualFee} / yr • {tier.bath}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary Card */}
              <div className="lg:col-span-5 bg-white border border-orange-200 rounded-xl p-4 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
                    <span className="font-bold text-slate-700">Estimated Breakdown</span>
                    <span className="font-medium text-orange-600">All Inclusive (11 Months)</span>
                  </div>

                  <div className="space-y-2 mt-3 text-xs">
                    <div className="flex justify-between text-slate-700">
                      <span>Room Rent & Accommodation:</span>
                      <span className="font-semibold text-slate-900">₹{selectedCalcTier.annualFeeNum.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-700">
                      <span>Mess Charges (4 Meals/day):</span>
                      <span className="font-bold text-emerald-700">Included (Free Buffet)</span>
                    </div>
                    <div className="flex justify-between text-slate-700">
                      <span>One-Time Registration:</span>
                      <span className="font-semibold text-slate-900">₹1,500</span>
                    </div>
                    <div className="flex justify-between text-slate-700">
                      <span>Refundable Caution Deposit:</span>
                      <span className="font-semibold text-slate-900">₹5,000 (Refundable)</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 mt-3 pt-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-slate-800">Total 1st Year Payable:</span>
                      <span className="text-xl font-black text-orange-600">
                        ₹{calcTotalFirstYear.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Subsequent years: ₹{selectedCalcTier.annualFeeNum.toLocaleString('en-IN')} / year (no security deposit).
                    </p>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-2.5 mt-3 text-[11px] text-orange-950 font-medium space-y-1 border border-orange-100">
                    <div className="flex justify-between">
                      <span>Semester 1 Advance:</span>
                      <span className="font-bold">₹{(calcSemSplit + 6500).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Semester 2 Due:</span>
                      <span className="font-semibold">₹{calcSemSplit.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onAskAI(`I would like to apply for the ${selectedCalcTier.type} in ${calcHostelGender === 'boys' ? 'Jupiter/Venus Boys Hostel' : 'Kasturba/Susan Girls Hostel'} at HITS. What is the room booking procedure and room availability?`)}
                  className="w-full mt-3 py-2 bg-slate-900 hover:bg-orange-600 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                  <span>Book This Room via AI</span>
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Cards for All 6 Tiers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hostelTiers.map((h, idx) => (
              <div 
                key={idx}
                className={`rounded-xl border p-5 flex flex-col justify-between transition-all ${
                  h.popular 
                    ? 'border-orange-500 bg-orange-50/20 shadow-xs ring-1 ring-orange-500' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {h.hostelBlocks}
                    </span>
                    {h.popular && (
                      <span className="inline-block bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h4 className="font-bold text-slate-950 text-base">{h.type}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{h.occupancy} • {h.bath}</p>
                  
                  <div className="mt-4 mb-4">
                    <span className="text-2xl font-black text-slate-900">{h.annualFee}</span>
                    <span className="text-xs text-slate-500 font-medium"> / Year</span>
                    <div className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>4-Meal Multi-cuisine Mess Included</span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                    {h.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <span className="text-orange-500 font-bold">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Caution Deposit:</span>
                    <span className="font-semibold text-slate-700">{h.cautionDeposit}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Registration Fee:</span>
                    <span className="font-semibold text-slate-700">{h.registrationFee}</span>
                  </div>

                  <button
                    onClick={() => onAskAI(`Tell me about hostel room availability, curfew timings, and booking steps for ${h.type} (${h.hostelBlocks}) at HITS Chennai.`)}
                    className="w-full py-2 bg-slate-900 hover:bg-orange-600 text-white rounded-lg text-xs font-bold transition-colors mt-2"
                  >
                    Check Availability
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Dining Schedule & Rules Banner */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Utensils className="w-4 h-4 text-orange-600" />
                <span>HITS Residential Dining & Meal Schedule:</span>
              </div>
              <p className="text-slate-600 mt-1 leading-relaxed">
                <strong>Breakfast:</strong> 7:00 AM – 8:15 AM | <strong>Lunch:</strong> 12:40 PM – 1:45 PM | <strong>High-Tea & Snacks:</strong> 4:30 PM – 5:30 PM | <strong>Dinner:</strong> 7:30 PM – 9:00 PM. Weekend special chicken/paneer feast on Wednesdays & Sundays.
              </p>
            </div>
            <button
              onClick={() => onAskAI('What are the complete dining menu, laundry rules, guest room rates, and curfew protocols for HITS hostels?')}
              className="px-3.5 py-2 bg-orange-600 text-white font-semibold rounded-lg text-xs shrink-0 hover:bg-orange-700 transition-colors"
            >
              Hostel Rules & FAQ
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: UGC Refund Policy */}
      {activeTab === 'refund' && (
        <div className="space-y-5">
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm">Official UGC-Compliant Admission Withdrawal & Refund Matrix</h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Refund percentages are determined by the date of formal written withdrawal relative to the notified start of the academic year.
              </p>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {refundSlabs.map((s, idx) => (
                <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-24 shrink-0 font-bold text-sm text-orange-600">{s.percentage}</div>
                    <div>
                      <p className="font-semibold text-slate-800">{s.timeline}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{s.deduction}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-semibold text-[11px] self-start sm:self-auto shrink-0">
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs space-y-2 text-slate-600">
            <p className="font-bold text-slate-800">Key Refund Conditions:</p>
            <p>1. 100% of refundable caution deposits & hostel security deposits are returned upon clearing the No-Dues clearance certificate.</p>
            <p>2. Application for cancellation must be submitted through the official student portal along with original bank passbook/cancelled cheque details for electronic NEFT credit.</p>
          </div>
        </div>
      )}

      {/* Tab 4: ERP Payment Modes */}
      {activeTab === 'payment' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="font-bold text-slate-900 text-base">Online ERP Portal (Instant E-Receipt)</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pay semester tuition, bus passes, and hostel fees 24/7 through the official HITS ERP student dashboard using Net Banking, Debit/Credit Card, or UPI with instant receipt generation.
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
              <div className="text-slate-500">Portal URL:</div>
              <div className="font-mono text-orange-600 font-semibold">https://hindustanuniv.ac.in/fees/</div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="font-bold text-slate-900 text-base">Bank NEFT / RTGS & Cash Challan</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Direct account transfer via Indian Overseas Bank (IOB) or HDFC Bank Padur branch. Submit the UTR number in ERP for verification.
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Beneficiary:</span>
                <span className="font-bold text-slate-800">Hindustan Institute of Tech & Science</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Bank & Branch:</span>
                <span className="font-semibold text-slate-800">IOB, Padur Branch (IFSC: IOBA0002554)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
