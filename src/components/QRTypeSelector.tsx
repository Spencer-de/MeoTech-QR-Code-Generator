import { QR_TYPES } from '../constants/qrTypes';
import { QRType } from '../types';
import { type LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';

interface QRTypeSelectorProps {
  selectedType: QRType | null;
  onSelect: (type: QRType) => void;
  onHover: (type: QRType | null) => void;
}

export const QRTypeSelector = ({ selectedType, onSelect, onHover }: QRTypeSelectorProps) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
    {QR_TYPES.map((type) => {
      const Icon = (Icons as unknown as Record<string, LucideIcon>)[type.icon];
      const isSelected = selectedType === type.id;
      return (
        <button
          key={type.id}
          onClick={() => onSelect(type.id)}
          onMouseEnter={() => onHover(type.id)}
          onMouseLeave={() => onHover(null)}
          className={`group bg-white rounded-2xl p-5 flex flex-col items-center gap-3 text-center transition-all duration-200 border-2 shadow-sm hover:shadow-md ${
            isSelected
              ? 'border-blue-500 shadow-md'
              : 'border-transparent hover:border-blue-100'
          }`}
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
            isSelected ? 'bg-blue-100' : 'bg-blue-50 group-hover:bg-blue-100'
          }`}>
            {Icon && <Icon size={28} className="text-blue-500" strokeWidth={1.5} />}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm">{type.name}</p>
            <p className="text-xs text-gray-400 mt-0.5 leading-snug">{type.description}</p>
          </div>
        </button>
      );
    })}
  </div>
);
