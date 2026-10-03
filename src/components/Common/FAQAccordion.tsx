import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '../../types';

interface FAQAccordionProps {
  items: FAQItem[];
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id || '']);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="divide-y divide-[#E8E2DA] border-y border-[#E8E2DA]">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="py-4">
            <button
              onClick={() => toggle(item.id)}
              className="w-full flex items-center justify-between gap-4 text-right cursor-pointer group"
              aria-expanded={isOpen}
            >
              <span className="text-sm sm:text-base font-semibold text-[#202224] group-hover:text-[#68645E] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#8F8B85] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#202224]' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="mt-3 text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian pl-6">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
