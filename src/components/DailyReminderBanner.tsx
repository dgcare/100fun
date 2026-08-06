import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Bell, Flame, Check, Clock } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface DailyReminderBannerProps {
  userProfile: UserProfile;
  onUpdateReminder: (enabled: boolean, time: string) => void;
  currentLanguage: Language;
}

export const DailyReminderBanner: React.FC<DailyReminderBannerProps> = ({
  userProfile,
  onUpdateReminder,
  currentLanguage
}) => {
  const [isEnabled, setIsEnabled] = useState(userProfile.customRemindersEnabled);
  const [reminderTime, setReminderTime] = useState(userProfile.reminderTime || '19:00');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onUpdateReminder(isEnabled, reminderTime);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 mt-4 mb-2">
      <div className="bg-white border-2 border-zinc-900 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-md bg-zinc-900 text-white flex items-center justify-center shrink-0">
            <Flame className="w-4 h-4 fill-white" />
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 text-xs flex items-center gap-1.5">
              {t('protectStreakTitle', currentLanguage, { count: userProfile.unbrokenLoginDays })}
            </h4>
          </div>
        </div>

        <div className="flex items-center space-x-2 self-end sm:self-center">
          <div className="flex items-center space-x-1 bg-zinc-100 px-2 py-1 rounded-md border border-zinc-200">
            <Clock className="w-3.5 h-3.5 text-zinc-600" />
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="text-xs font-bold text-zinc-900 outline-none bg-transparent cursor-pointer"
            />
          </div>

          <button
            onClick={handleSave}
            className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs rounded-md shadow-xs transition-all flex items-center space-x-1 cursor-pointer"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
            <span>{saved ? t('savedReminderBtn', currentLanguage) : t('setReminderBtn', currentLanguage)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
