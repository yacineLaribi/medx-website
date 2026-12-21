'use client';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import {
  CheckCircle2,
  ChevronRight,
  User,
  Users,
  CheckSquare,
  Send,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';

// Complete list of Faculties of Medicine in Algeria
const ALGERIAN_MEDICAL_FACULTIES = [
  'Faculté de Médecine d’Alger (Université d’Alger 1 Benyoucef Benkhedda)',
  'Faculté de Médecine d’Oran (Université Oran 1 Ahmed Ben Bella)',
  'Faculté de Médecine de Constantine (Université Constantine 3 Salah Boubnider)',
  'Faculté de Médecine d’Annaba (Université Badji Mokhtar)',
  'Faculté de Médecine de Sétif (Université Ferhat Abbas Sétif 1)',
  'Faculté de Médecine de Tlemcen (Université Abou Bekr Belkaïd)',
  'Faculté de Médecine de Batna (Université Batna 2 Mostefa Ben Boulaïd)',
  'Faculté de Médecine de Sidi Bel Abbès (Université Djillali Liabès)',
  'Faculté de Médecine de Blida (Université Blida 1 Saad Dahlab)',
  'Faculté de Médecine de Tizi Ouzou (Université Mouloud Mammeri)',
  'Faculté de Médecine de Béjaïa (Université Abderrahmane Mira)',
  'Faculté de Médecine de Mostaganem (Université Abdelhamid Ibn Badis)',
  'Faculté de Médecine d’Ouargla (Université Kasdi Merbah)',
  'Faculté de Médecine de Béchar (Université Tahri Mohammed)',
  'Faculté de Médecine de Laghouat (Université Amar Telidji)',
  'Faculté de Médecine de Biskra (Université Mohamed Khider)',
  'Faculté de Médecine de Jijel (Université Mohammed Seddik Benyahia)',
  'Faculté de Médecine de Chlef (Université Hassiba Benbouali)',
  'Faculté de Médecine de Mascara (Université Mustapha Stambouli)',
  'Faculté de Médecine de Djelfa (Université Ziane Achour)',
  'Faculté de Médecine d’El Oued (Université Hamma Lakhdar)',
  'Faculté de Médecine de Médéa (Université Yahia Farès)',
  'Faculté de Médecine d’Oum El Bouaghi (Université Larbi Ben M’hidi)',
  'Faculté de Médecine de Saïda (Université Dr. Tahar Moulay)',
  'Faculté de Médecine de Skikda (Université 20 Août 1955)',
  'Faculté de Médecine de Tiaret (Université Ibn Khaldoun)',
  'Faculté de Médecine de Bordj Bou Arréridj (Université Mohamed El Bachir El Ibrahimi)',
  'Faculté de Médecine de M’sila (Université Mohamed Boudiaf)',
  'Faculté de Médecine de Guelma (Université 8 Mai 1945)',
  'Faculté de Médecine de Tébessa (Université Larbi Tébessi)',
  'Faculté de Médecine de Khenchela (Université Abbas Laghrour)',
  'Faculté de Médecine d’Adrar (Université Ahmed Draïa)',
  'Faculté de Médecine de Tamanrasset (Université Amine El Okel El Hadj Moussa)',
  'Faculté de Médecine de Boumerdès (Université M’Hamed Bougara)',
  'Faculté de Médecine de Tipaza (Centre Universitaire Morsli Abdellah)',
  'Faculté de Médecine de Relizane (Université Ahmed Zabana)',
  'Faculté de Médecine d’Aïn Témouchent (Université Belhadj Bouchaïb)',
  'Faculté de Médecine d’Aïn Defla (Université Djilali Bounaama)',
  'Faculté de Médecine de Ghardaïa (Université de Ghardaïa)',
  'Faculté de Médecine de Mila (Centre Universitaire Abdelhafid Boussouf)',
  'Faculté de Médecine de Bouira (Université Akli Mohand Oulhadj)',
  'Faculté de Médecine de Tissemsilt (Université Ahmed Ben Yahia El Wancharissi)',
  'Faculté de Médecine d’El Bayadh (Centre Universitaire Nour Bachir)',
  'Faculté de Médecine de Naâma (Centre Universitaire Salhi Ahmed)',
  'Faculté de Médecine de Souk Ahras (Université Mohamed Cherif Messaadia)',
  'Faculté de Médecine d’El Tarf (Université Chadli Bendjedid)',
];

const CLINICAL_YEARS = ['4th Year', '5th Year', '6th Year', '7th Year (Intern)'];

const SKILL_OPTIONS = [
  'Clinical Reasoning',
  'Emergency & First Aid',
  'Suturing & Minor Surgery',
  'ECG & Radiology Interpretation',
  'Practical Skills',
  'Communication & Debate',
  'Team Leadership & Coordination',
  'Digital / Tech Tools',
];

// Official MEDX Brand Color Tokens:
// Deep Navy: #071952 (dominant base)
// Cyan: #37B7C3 (primary accent)
// White: #FDFEFE (crisp text/highlights)
// Orange: #FF762C (badges/callouts)
const glass =
  'bg-[#071952]/85 backdrop-blur-xl rounded-2xl shadow-2xl border border-[#37B7C3]/35 p-6 sm:p-8 md:p-12 relative overflow-hidden';
const inputClass =
  'w-full p-3.5 rounded-xl bg-[#071952]/70 border border-[#37B7C3]/35 text-[#FDFEFE] placeholder-[#FDFEFE]/45 focus:outline-none focus:border-[#37B7C3] focus:ring-1 focus:ring-[#37B7C3] transition-all duration-300';
const labelClass = 'block text-[#FDFEFE]/90 text-sm font-medium mb-2 tracking-wide';
const buttonClass =
  'px-8 py-3 rounded-lg font-bold tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95';
const primaryButton = `${buttonClass} bg-gradient-to-r from-[#37B7C3] to-[#269ba6] text-[#071952] shadow-[0_0_15px_rgba(55,183,195,0.4)] hover:shadow-[0_0_25px_rgba(55,183,195,0.65)]`;
const secondaryButton = `${buttonClass} bg-transparent border-2 border-[#FDFEFE]/25 text-[#FDFEFE] hover:border-[#37B7C3] hover:bg-[#37B7C3]/10`;
const radioLabelClass = 'flex items-center space-x-3 cursor-pointer group';
const radioInputClass =
  "appearance-none w-5 h-5 border-2 border-[#37B7C3]/60 rounded-full checked:border-[#37B7C3] checked:bg-[#37B7C3] transition-all duration-200 relative before:content-[''] before:absolute before:inset-[3px] before:rounded-full checked:before:bg-[#071952]";

type TeamInfo = {
  team_name: string;
  scientific_club: string;
  faculty: string;
  motivation: string;
  anything_to_add: string;
};

type Member = {
  full_name: string;
  year_of_study: string;
  phone: string;
  email: string;
  whatsapp_or_telegram: string;
  skills: string[];
};

type Accompagnateur = {
  full_name: string;
  phone: string;
  email: string;
  scientific_club: string;
};

const initialTeam: TeamInfo = {
  team_name: '',
  scientific_club: '',
  faculty: '',
  motivation: '',
  anything_to_add: '',
};

const initialMember: Member = {
  full_name: '',
  year_of_study: '',
  phone: '',
  email: '',
  whatsapp_or_telegram: '',
  skills: [],
};

const initialAccompagnateur: Accompagnateur = {
  full_name: '',
  phone: '',
  email: '',
  scientific_club: '',
};

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const isValidPhone = (value: string) =>
  /^[+\d\s\-()]{8,20}$/.test(value.trim());

const MedxReg = () => {
  const [step, setStep] = useState(0); // 0: Team, 1: Members (1-4), 2: Accompagnateurs, 3: Motivation & Final, 4: Success
  const [team, setTeam] = useState<TeamInfo>({ ...initialTeam });
  const [members, setMembers] = useState<Member[]>([
    { ...initialMember }, // Member 1 (Team Leader)
    { ...initialMember },
    { ...initialMember },
    { ...initialMember },
  ]);
  const [accompagnateurs, setAccompagnateurs] = useState<Accompagnateur[]>([
    { ...initialAccompagnateur },
    { ...initialAccompagnateur },
  ]);
  const [loading, setLoading] = useState(false);

  const handleTeamChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTeam((prev) => ({ ...prev, [name]: value }));
  };

  const handleMemberChange = (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    let { name, value, type, checked } = e.target;
    if (name.startsWith('year_of_study_')) name = 'year_of_study';

    setMembers((prev) => {
      const updated = [...prev];
      if (type === 'checkbox') {
        const currentSkills = updated[idx].skills;
        const nextSkills = checked
          ? currentSkills.includes(value)
            ? currentSkills
            : [...currentSkills, value]
          : currentSkills.filter((s) => s !== value);
        updated[idx] = { ...updated[idx], skills: nextSkills };
      } else {
        updated[idx] = { ...updated[idx], [name]: value };
      }
      return updated;
    });
  };

  const handleAccompagnateurChange = (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setAccompagnateurs((prev) => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], [name]: value };
      return updated;
    });
  };

  const validateTeam = () => {
    if (!team.team_name.trim() || !team.scientific_club.trim() || !team.faculty) {
      toast.error('Please fill team name, scientific club, and faculty.');
      return false;
    }
    return true;
  };

  const validateMembers = () => {
    for (let i = 0; i < members.length; i += 1) {
      const m = members[i];
      const label = i === 0 ? 'Member 1 (Team Leader)' : `Member ${i + 1}`;
      if (
        !m.full_name.trim() ||
        !m.year_of_study ||
        !m.phone.trim() ||
        !m.email.trim() ||
        !m.whatsapp_or_telegram.trim() ||
        m.skills.length === 0
      ) {
        toast.error(`Please fill all required fields and skills for ${label}.`);
        return false;
      }
      if (!isValidEmail(m.email)) {
        toast.error(`${label} email format is invalid.`);
        return false;
      }
      if (!isValidPhone(m.phone)) {
        toast.error(`${label} phone number is invalid.`);
        return false;
      }
    }
    return true;
  };

  const validateAccompagnateurs = () => {
    for (let i = 0; i < accompagnateurs.length; i += 1) {
      const a = accompagnateurs[i];
      const label = `Accompagnateur ${i + 1}`;
      if (
        !a.full_name.trim() ||
        !a.phone.trim() ||
        !a.email.trim() ||
        !a.scientific_club.trim()
      ) {
        toast.error(`Please fill all required fields for ${label}.`);
        return false;
      }
      if (!isValidEmail(a.email)) {
        toast.error(`${label} email format is invalid.`);
        return false;
      }
      if (!isValidPhone(a.phone)) {
        toast.error(`${label} phone number is invalid.`);
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateTeam()) {
      setStep(0);
      return;
    }
    if (!validateMembers()) {
      setStep(1);
      return;
    }
    if (!validateAccompagnateurs()) {
      setStep(2);
      return;
    }
    if (!team.motivation.trim()) {
      toast.error('Please share your team motivation to join MEDX.');
      return;
    }

    setLoading(true);
    toast.loading('Submitting registration...');

    try {
      const payload = {
        submitted_at: new Date().toISOString(),
        team,
        leader: members[0],
        members,
        accompagnateurs,
      };

      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz0dguWy2T_G6ZJDCIaCZGfyvS-rGaJ_qyGiMFYbdRvwzvNUpH6lmeWiPaXsziPSk5C0w/exec';

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      toast.dismiss();
      toast.success('Registration successful!');
      setStep(4);
    } catch (err) {
      toast.dismiss();
      const msg = err instanceof Error ? err.message : 'Submission failed.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { title: 'Team & Faculty', icon: <Stethoscope className="w-5 h-5" /> },
    { title: 'Members (4)', icon: <Users className="w-5 h-5" /> },
    { title: 'Accompagnateurs', icon: <ShieldCheck className="w-5 h-5" /> },
    { title: 'Final', icon: <CheckSquare className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen my-16 md:my-24 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <form className={`w-full max-w-4xl mx-auto ${glass}`} onSubmit={handleSubmit}>
        {/* Decorative Accents */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#37B7C3] to-transparent opacity-80" />
        <div className="absolute top-0 right-0 w-36 h-36 bg-[#37B7C3] rounded-full blur-[110px] opacity-20 -z-10" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#FF762C] rounded-full blur-[130px] opacity-15 -z-10" />

        {step < 4 && (
          <>
            <div className="flex flex-col items-center mb-10">
              <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-[#37B7C3]/15 border border-[#37B7C3]/40 mb-5">
                <Stethoscope className="w-9 h-9 text-[#37B7C3]" />
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FDFEFE] via-[#37B7C3] to-[#FDFEFE] text-center tracking-tight mb-3">
                MEDX Registration
              </h1>
              <p className="text-[#FDFEFE]/80 text-center max-w-2xl text-base md:text-lg font-medium">
                National Medical Competition — Official Faculty Delegation Form
              </p>
            </div>

            {/* Stepper */}
            <div className="relative mb-10 hidden md:block">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[#FDFEFE]/15 -translate-y-1/2 rounded-full" />
              <div
                className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-[#37B7C3] to-[#FF762C] -translate-y-1/2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(step / (steps.length - 1)) * 100}%` }}
              />
              <div className="flex justify-between items-center relative z-10">
                {steps.map((s, i) => (
                  <div key={s.title} className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        step > i
                          ? 'bg-[#37B7C3] text-[#071952] shadow-[0_0_15px_rgba(55,183,195,0.6)]'
                          : step === i
                            ? 'bg-[#071952] border-2 border-[#37B7C3] text-[#37B7C3] scale-110 shadow-[0_0_18px_rgba(55,183,195,0.35)]'
                            : 'bg-[#FDFEFE]/5 border border-[#FDFEFE]/15 text-[#FDFEFE]/40'
                      }`}
                    >
                      {step > i ? <CheckCircle2 className="w-6 h-6" /> : s.icon}
                    </div>
                    <span
                      className={`mt-2 text-xs font-semibold tracking-wider uppercase ${
                        step >= i ? 'text-[#FDFEFE]' : 'text-[#FDFEFE]/35'
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#071952]/60 border border-[#37B7C3]/30 rounded-xl p-4 mb-8 text-sm text-[#FDFEFE]/80">
              <strong className="text-[#FDFEFE]">Delegation rule:</strong> 4 medical
              students (clinical cycle, with{' '}
              <span className="text-[#FF762C] font-semibold">
                Member 1 as Team Leader
              </span>
              ) + 2 partner scientific club accompagnateurs.
            </div>
          </>
        )}

        {/* STEP 0: Team & Faculty */}
        {step === 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#FDFEFE] border-b border-[#37B7C3]/35 pb-3">
              1. Team & Faculty Details
            </h2>

            <div>
              <label className={labelClass}>Team Name *</label>
              <input
                className={inputClass}
                placeholder="Enter your team name"
                name="team_name"
                value={team.team_name}
                onChange={handleTeamChange}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Partner Scientific Club *</label>
              <input
                className={inputClass}
                placeholder="e.g. Club Scientifique ZENITH"
                name="scientific_club"
                value={team.scientific_club}
                onChange={handleTeamChange}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Faculty of Medicine (Algeria) *</label>
              <select
                className={inputClass}
                name="faculty"
                value={team.faculty}
                onChange={handleTeamChange}
                required
              >
                <option value="" disabled className="bg-[#071952] text-[#FDFEFE]/60">
                  Select your Faculty of Medicine
                </option>
                {ALGERIAN_MEDICAL_FACULTIES.map((fac) => (
                  <option
                    key={fac}
                    value={fac}
                    className="bg-[#071952] text-[#FDFEFE]"
                  >
                    {fac}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end pt-4 border-t border-[#FDFEFE]/10">
              <button
                type="button"
                className={`${primaryButton} flex items-center gap-2`}
                onClick={() => validateTeam() && setStep(1)}
              >
                Continue <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 1: Members 1 to 4 */}
        {step === 1 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-[#FDFEFE] border-b border-[#37B7C3]/35 pb-3">
              2. Team Members Information
            </h2>

            {members.map((m, idx) => {
              const isLeader = idx === 0;
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border relative ${
                    isLeader
                      ? 'bg-[#071952]/75 border-[#FF762C]/60'
                      : 'bg-[#071952]/50 border-[#37B7C3]/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl font-bold text-[#FDFEFE] flex items-center gap-2">
                      <User className="w-5 h-5 text-[#37B7C3]" />
                      {isLeader ? 'Member 1 — Team Leader' : `Member ${idx + 1}`}
                    </h3>
                    {isLeader && (
                      <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-[#FF762C]/20 text-[#FF762C] border border-[#FF762C]/50">
                        Leader
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input
                        className={inputClass}
                        placeholder="Full name"
                        name="full_name"
                        value={m.full_name}
                        onChange={(e) => handleMemberChange(idx, e)}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Email *</label>
                      <input
                        className={inputClass}
                        type="email"
                        placeholder="email@example.com"
                        name="email"
                        value={m.email}
                        onChange={(e) => handleMemberChange(idx, e)}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Phone Number *</label>
                      <input
                        className={inputClass}
                        type="tel"
                        placeholder="05/06/07..."
                        name="phone"
                        value={m.phone}
                        onChange={(e) => handleMemberChange(idx, e)}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>WhatsApp / Telegram *</label>
                      <input
                        className={inputClass}
                        placeholder="Phone number or @username"
                        name="whatsapp_or_telegram"
                        value={m.whatsapp_or_telegram}
                        onChange={(e) => handleMemberChange(idx, e)}
                        required
                      />
                    </div>

                    <div className="md:col-span-2 bg-[#071952]/65 border border-[#37B7C3]/20 p-4 rounded-xl">
                      <label className={labelClass}>Year of Study *</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                        {CLINICAL_YEARS.map((y) => (
                          <label key={y} className={radioLabelClass}>
                            <input
                              type="radio"
                              name={`year_of_study_${idx}`}
                              className={radioInputClass}
                              value={y}
                              checked={m.year_of_study === y}
                              onChange={(e) => handleMemberChange(idx, e)}
                            />
                            <span className="text-[#FDFEFE] text-sm">{y}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-2 bg-[#071952]/65 border border-[#37B7C3]/20 p-4 rounded-xl">
                      <label className={labelClass}>Skills *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                        {SKILL_OPTIONS.map((skill) => (
                          <label
                            key={skill}
                            className="flex items-center space-x-3 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              name="skills"
                              value={skill}
                              checked={m.skills.includes(skill)}
                              onChange={(e) => handleMemberChange(idx, e)}
                              className="w-4 h-4 accent-[#37B7C3]"
                            />
                            <span className="text-[#FDFEFE] text-sm">{skill}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="flex justify-between pt-4 border-t border-[#FDFEFE]/10">
              <button type="button" className={secondaryButton} onClick={() => setStep(0)}>
                Back
              </button>
              <button
                type="button"
                className={`${primaryButton} flex items-center gap-2`}
                onClick={() => validateMembers() && setStep(2)}
              >
                Continue <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Accompagnateurs */}
        {step === 2 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-[#FDFEFE] border-b border-[#37B7C3]/35 pb-3">
              3. Accompagnateurs (2 Representatives)
            </h2>

            {accompagnateurs.map((a, idx) => (
              <div
                key={idx}
                className="bg-[#071952]/55 p-6 rounded-2xl border border-[#37B7C3]/25"
              >
                <h3 className="text-xl font-bold text-[#FDFEFE] mb-5 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#37B7C3]" />
                  Accompagnateur {idx + 1}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      className={inputClass}
                      placeholder="Full name"
                      name="full_name"
                      value={a.full_name}
                      onChange={(e) => handleAccompagnateurChange(idx, e)}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Scientific Club *</label>
                    <input
                      className={inputClass}
                      placeholder="Club name"
                      name="scientific_club"
                      value={a.scientific_club}
                      onChange={(e) => handleAccompagnateurChange(idx, e)}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <input
                      className={inputClass}
                      type="tel"
                      placeholder="05/06/07..."
                      name="phone"
                      value={a.phone}
                      onChange={(e) => handleAccompagnateurChange(idx, e)}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email *</label>
                    <input
                      className={inputClass}
                      type="email"
                      placeholder="email@example.com"
                      name="email"
                      value={a.email}
                      onChange={(e) => handleAccompagnateurChange(idx, e)}
                      required
                    />
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between pt-4 border-t border-[#FDFEFE]/10">
              <button type="button" className={secondaryButton} onClick={() => setStep(1)}>
                Back
              </button>
              <button
                type="button"
                className={`${primaryButton} flex items-center gap-2`}
                onClick={() => validateAccompagnateurs() && setStep(3)}
              >
                Continue <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Motivation & Final */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#FDFEFE] border-b border-[#37B7C3]/35 pb-3">
              4. Team Motivation & Final Details
            </h2>

            <div>
              <label className={labelClass}>
                Motivation to join MEDX (for the whole team) *
              </label>
              <textarea
                className={`${inputClass} min-h-[140px] resize-y`}
                placeholder="Tell us why your delegation wants to participate in MEDX..."
                name="motivation"
                value={team.motivation}
                onChange={handleTeamChange}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Anything to add? (Optional)</label>
              <textarea
                className={`${inputClass} min-h-[110px] resize-y`}
                placeholder="Any notes, questions, or logistics remarks..."
                name="anything_to_add"
                value={team.anything_to_add}
                onChange={handleTeamChange}
              />
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-between gap-4 pt-6 border-t border-[#FDFEFE]/10">
              <button
                type="button"
                className={`${secondaryButton} w-full sm:w-auto`}
                onClick={() => setStep(2)}
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`${primaryButton} w-full sm:w-auto flex items-center justify-center gap-2 ${
                  loading ? 'opacity-60 cursor-not-allowed' : ''
                }`}
              >
                <Send className="w-5 h-5" />
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Success */}
        {step === 4 && (
          <div className="text-center py-10 space-y-5">
            <div className="mx-auto w-20 h-20 rounded-full bg-[#37B7C3]/20 border-2 border-[#37B7C3]/60 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-[#37B7C3]" />
            </div>
            <h2 className="text-3xl font-extrabold text-[#FDFEFE]">
              Registration Successful!
            </h2>
            <p className="text-[#FDFEFE]/80 max-w-xl mx-auto">
              Thank you for registering your delegation for MEDX. We have
              received your application and will contact Member 1 (Team Leader)
              soon.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-[#37B7C3] to-[#269ba6] text-[#071952] font-bold shadow-[0_0_20px_rgba(55,183,195,0.4)] hover:scale-105 transition-transform"
            >
              Back to Home <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        )}
      </form>
    </div>
  );
};

export default MedxReg;