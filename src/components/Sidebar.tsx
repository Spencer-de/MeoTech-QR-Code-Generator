import { X, PlusCircle, BarChart2, Grid2x2, User, CreditCard, MessageSquare, HelpCircle } from 'lucide-react';
import { ViewId } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateNew: () => void;
  onNavigate: (view: ViewId) => void;
  activeView: ViewId;
}

const NAV_ITEMS: { id: ViewId; icon: React.ElementType; label: string }[] = [
  { id: 'create',      icon: PlusCircle,   label: 'Create QR Code' },
  { id: 'analytics',   icon: BarChart2,    label: 'Analytics'      },
  { id: 'my-qr-codes', icon: Grid2x2,      label: 'My QR Codes'    },
  { id: 'account',     icon: User,         label: 'My Account'     },
  { id: 'billing',     icon: CreditCard,   label: 'Billing'        },
  { id: 'contact',     icon: MessageSquare, label: 'Contact us'    },
  { id: 'faqs',        icon: HelpCircle,   label: 'FAQs'           },
];

export const Sidebar = ({ isOpen, onClose, onCreateNew, onNavigate, activeView }: SidebarProps) => {
  const handleItem = (id: ViewId) => {
    if (id === 'create' || id === 'billing') {
      if (id === 'create') onCreateNew();
      else onNavigate(id);
      onClose();
      return;
    }
    onNavigate(id);
  };

  return (
    <>
      <aside
        className={`fixed left-0 top-0 h-full w-60 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center p-1.5 shrink-0">
              <div className="grid grid-cols-2 gap-[3px] w-full h-full">
                <div className="bg-white rounded-[2px]" />
                <div className="bg-white rounded-[2px]" />
                <div className="bg-white rounded-[2px]" />
                <div className="bg-blue-300 rounded-[2px]" />
              </div>
            </div>
            <div className="leading-tight">
              <p className="text-[10px] text-gray-400 leading-none">MeoTech</p>
              <p className="font-bold text-gray-900 text-sm">QR Code Generator</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition"
          >
            <X size={16} className="text-gray-500" />
          </button>
        </div>

        <nav className="flex-1 py-2 overflow-y-auto">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = item.id === activeView;
            return (
              <button
                key={item.id}
                onClick={() => handleItem(item.id)}
                className={`relative w-full flex items-center gap-3 px-5 py-3 text-sm font-medium transition text-left
                  ${isActive
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                {isActive && (
                  <span className="absolute left-0 inset-y-0 w-[3px] bg-blue-500 rounded-r-full" />
                )}
                <Icon size={18} strokeWidth={1.8} className="shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-4 pb-5 pt-3 border-t border-gray-100 shrink-0">
          <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full border-2 border-gray-200 flex items-center justify-center shrink-0">
                <span className="text-[9px] font-bold text-gray-400">F</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-700">Free plan</p>
                <p className="text-[10px] text-gray-400">Unlimited QR codes</p>
              </div>
            </div>
            <button
              onClick={() => handleItem('billing')}
              className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-sm font-semibold rounded-xl transition"
            >
              Upgrade
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
