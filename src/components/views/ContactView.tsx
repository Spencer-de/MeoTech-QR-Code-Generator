import { useState } from 'react';
import { Send, Check, MessageSquare, Mail, Phone, MapPin } from 'lucide-react';

export const ContactView = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const isValid = form.name.trim() && form.email.trim() && form.message.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-6 py-20 flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
          <Check size={28} className="text-blue-500" />
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-gray-900">Message Sent!</p>
          <p className="text-sm text-gray-500 mt-2">We'll get back to you within 24–48 hours.</p>
        </div>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
          className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-center gap-3 mb-2">
        <MessageSquare size={22} className="text-blue-500" />
        <h1 className="text-2xl font-bold text-gray-900">Contact Us</h1>
      </div>
      <p className="text-sm text-gray-500 mb-8">Have a question or feedback? We'd love to hear from you.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="sm:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Your name"
                  className="mt-1.5 w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="your@email.com"
                  className="mt-1.5 w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={update('subject')}
                placeholder="How can we help?"
                className="mt-1.5 w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Message</label>
              <textarea
                value={form.message}
                onChange={update('message')}
                rows={5}
                placeholder="Your message..."
                className="mt-1.5 w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={!isValid}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              <Send size={14} /> Send Message
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
            <p className="font-bold text-gray-900 text-sm">Get in touch</p>
            <ContactDetail icon={<Mail size={15} className="text-blue-500" />} label="Email" value="hello@qrgenerator.com" />
            <ContactDetail icon={<Phone size={15} className="text-blue-500" />} label="Phone" value="+1 (555) 000-0000" />
            <ContactDetail icon={<MapPin size={15} className="text-blue-500" />} label="Location" value="San Francisco, CA" />
          </div>
          <div className="bg-blue-50 rounded-2xl p-5">
            <p className="text-sm font-semibold text-blue-800 mb-1">Response time</p>
            <p className="text-xs text-blue-700">We typically respond within 24–48 business hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

function ContactDetail({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm text-gray-700">{value}</p>
      </div>
    </div>
  );
}
