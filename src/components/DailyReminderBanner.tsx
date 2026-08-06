import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Bell, Flame, Check, Clock } from 'lucide-react';

interface DailyReminderBannerProps {
  userProfile: UserProfile;
  onUpdateReminder: (enabled: boolean, time: string) => void;
}

export const DailyReminderBanner: React.FC<DailyReminderBannerProps> = ({
  userProfile,
  onUpdateReminder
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
    <div className="bg-gradient-to-r from-orange-50 via-amber-50 to-amber-100 border border-amber-200 rounded-2xl p-4 my-4 max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs">
          <Flame className="w-6 h-6 fill-white" />
        </div>
        <div>
          <h4 className="font-bold text-amber-950 text-sm flex items-center gap-2">
            Protect Your {userProfile.unbrokenLoginDays}-Day Unbroken Streak!
          </h4>
          <p className="text-xs text-amber-800">
            Set personalized daily study reminders to keep your reading momentum going strong.
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3 self-end sm:self-center">
        <div className="flex items-center space-x-1 bg-white px-2.5 py-1.5 rounded-xl border border-amber-300">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            className="text-xs font-bold text-slate-800 outline-none bg-transparent cursor-pointer"
          />
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl shadow-xs transition-transform active:scale-95 flex items-center space-x-1"
        >
          {saved ? <Check className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
          <span>{saved ? 'Saved!' : 'Set Reminder'}</span>
        </button>
      </div>
    </div>
  );
};
