import { useState, useEffect } from 'react';
import { User, Lock, Eye, EyeOff, Check, Mail, Phone, Building2, Hash, Globe, MapPin } from 'lucide-react';
import { getUserProfile, saveUserProfile, UserProfile } from '../../utils/storage';

type TabId = 'general' | 'billing';

export const AccountView = () => {
  const [tab, setTab] = useState<TabId>('general');
  const [profile, setProfile] = useState<UserProfile>({
    firstName: '', lastName: '', email: '', phone: '',
    billingType: 'company', companyName: '', taxId: '',
    billingFirstName: '', billingSurname: '', billingEmail: '',
    address: '', postalCode: '', city: '', country: '',
  });
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);
  const [pwdSaved, setPwdSaved] = useState(false);
  const [billingSaved, setBillingSaved] = useState(false);

  useEffect(() => {
    setProfile(getUserProfile());
  }, []);

  const update = (field: keyof UserProfile) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setProfile(prev => ({ ...prev, [field]: e.target.value }));

  const handleSaveProfile = () => {
    saveUserProfile(profile);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleUpdatePassword = () => {
    if (!password || password !== confirmPassword) return;
    setPwdSaved(true);
    setPassword('');
    setConfirmPassword('');
    setTimeout(() => setPwdSaved(false), 2000);
  };

  const handleSaveBilling = () => {
    saveUserProfile(profile);
    setBillingSaved(true);
    setTimeout(() => setBillingSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Account</h1>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200">
        {([
          { id: 'general' as TabId, label: 'General information' },
          { id: 'billing' as TabId, label: 'Billing information' },
        ]).map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-5 pb-3 pt-1 text-sm font-semibold border-b-2 -mb-px transition ${
              tab === t.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── General information tab ── */}
      {tab === 'general' && (
        <div className="space-y-6">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Personal information</h2>
            <div className="bg-white rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="First Name"
                  icon={<User size={16} className="text-gray-400" />}
                  value={profile.firstName}
                  onChange={update('firstName')}
                  placeholder="E.g. George"
                />
                <InputField
                  label="Last Name & Surname"
                  icon={<User size={16} className="text-gray-400" />}
                  value={profile.lastName}
                  onChange={update('lastName')}
                  placeholder="E.g. Kwarteng"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Email"
                  icon={<Mail size={16} className="text-gray-400" />}
                  value={profile.email}
                  onChange={update('email')}
                  placeholder="E.g. name@email.com"
                  type="email"
                  disabled
                />
                <InputField
                  label="Telephone"
                  icon={<Phone size={16} className="text-gray-400" />}
                  value={profile.phone}
                  onChange={update('phone')}
                  placeholder="E.g. 6555123"
                  type="tel"
                />
              </div>
              <button
                onClick={handleSaveProfile}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
              >
                {profileSaved && <Check size={14} />}
                {profileSaved ? 'Updated!' : 'Update'}
              </button>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Change password</h2>
            <div className="bg-white rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="grid grid-cols-2 gap-4">
                <PasswordField
                  label="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  show={showPwd}
                  onToggle={() => setShowPwd(p => !p)}
                />
                <PasswordField
                  label="Confirm password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  show={showConfirmPwd}
                  onToggle={() => setShowConfirmPwd(p => !p)}
                />
              </div>
              <button
                onClick={handleUpdatePassword}
                disabled={!password || password !== confirmPassword}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white rounded-xl text-sm font-semibold transition"
              >
                {pwdSaved && <Check size={14} />}
                {pwdSaved ? 'Updated!' : 'Update'}
              </button>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Language</h2>
            <div className="bg-white rounded-2xl p-6 space-y-4 shadow-sm max-w-sm">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Select Language</label>
                <div className="flex items-center gap-3 px-3 py-2.5 border border-gray-200 rounded-xl bg-white focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent transition">
                  <Globe size={16} className="text-gray-400 shrink-0" />
                  <select
                    className="flex-1 text-sm bg-transparent focus:outline-none text-gray-800 appearance-none cursor-pointer"
                    value="en"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="pt">Portuguese</option>
                    <option value="zh">Chinese</option>
                    <option value="ja">Japanese</option>
                    <option value="ko">Korean</option>
                    <option value="ar">Arabic</option>
                    <option value="hi">Hindi</option>
                  </select>
                </div>
              </div>
              <button
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
              >
                Update
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ── Billing information tab ── */}
      {tab === 'billing' && (
        <div className="bg-white rounded-2xl p-6 space-y-5 shadow-sm">
          {/* Company / Private toggle */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Type</label>
            <div className="grid grid-cols-2 gap-3 max-w-sm">
              {(['company', 'private'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setProfile(prev => ({ ...prev, billingType: type }))}
                  className={`py-3 rounded-2xl text-sm font-semibold border-2 transition capitalize ${
                    profile.billingType === type
                      ? 'border-blue-400 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Company name"
              icon={<Building2 size={16} className="text-gray-400" />}
              value={profile.companyName}
              onChange={update('companyName')}
              placeholder="E.g. My Company"
            />
            <InputField
              label="Tax ID"
              icon={<Hash size={16} className="text-gray-400" />}
              value={profile.taxId}
              onChange={update('taxId')}
              placeholder="E.g. 12-3456789"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Name"
              icon={<User size={16} className="text-gray-400" />}
              value={profile.billingFirstName}
              onChange={update('billingFirstName')}
              placeholder="E.g. Williamson"
            />
            <InputField
              label="Surname"
              icon={<User size={16} className="text-gray-400" />}
              value={profile.billingSurname}
              onChange={update('billingSurname')}
              placeholder="E.g. Smith"
            />
          </div>

          <InputField
            label="Email"
            icon={<Mail size={16} className="text-gray-400" />}
            value={profile.billingEmail}
            onChange={update('billingEmail')}
            placeholder="E.g. name@email.com"
            type="email"
          />

          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Address"
              icon={<MapPin size={16} className="text-gray-400" />}
              value={profile.address}
              onChange={update('address')}
              placeholder=""
            />
            <InputField
              label="Postal code"
              icon={<Hash size={16} className="text-gray-400" />}
              value={profile.postalCode}
              onChange={update('postalCode')}
              placeholder="E.g. 98173"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="City"
              icon={<MapPin size={16} className="text-gray-400" />}
              value={profile.city}
              onChange={update('city')}
              placeholder="E.g. Los Angeles"
            />
            <InputField
              label="Country"
              icon={<Globe size={16} className="text-gray-400" />}
              value={profile.country}
              onChange={update('country')}
              placeholder="E.g. United States"
            />
          </div>

          <button
            onClick={handleSaveBilling}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition"
          >
            {billingSaved && <Check size={14} />}
            {billingSaved ? 'Saved!' : 'Save'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ── Helper: InputField ── */
interface InputFieldProps {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}

function InputField({ label, icon, value, onChange, placeholder, type = 'text', disabled }: InputFieldProps) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1.5 block">{label}</label>
      <div className={`flex items-center gap-3 px-3 py-2.5 border border-gray-200 rounded-xl transition ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent'}`}>
        <span className="shrink-0 text-gray-400">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 text-sm bg-transparent focus:outline-none text-gray-800 placeholder-gray-300 disabled:cursor-not-allowed disabled:text-gray-400"
        />
      </div>
    </div>
  );
}

/* ── Helper: PasswordField ── */
interface PasswordFieldProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  show: boolean;
  onToggle: () => void;
}

function PasswordField({ label, value, onChange, show, onToggle }: PasswordFieldProps) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1.5 block">{label}</label>
      <div className="flex items-center gap-3 px-3 py-2.5 border border-gray-200 rounded-xl bg-white focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent transition">
        <Lock size={16} className="text-gray-400 shrink-0" />
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          className="flex-1 text-sm bg-transparent focus:outline-none text-gray-800"
        />
        <button type="button" onClick={onToggle} className="shrink-0 text-gray-400 hover:text-gray-600 transition">
          {show ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>
      </div>
    </div>
  );
}
