import { Input } from '@/components/common/Input';
import { TextArea } from '@/components/common/TextArea';
import { Select } from '@/components/common/Select';
import { TRAVEL_CATEGORIES, TRAVEL_STYLES } from '@/utils/constants';

export const TripFormStep1 = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Trip Details</h2>
      <p className="text-slate-600">Tell us about your trip</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="Trip Title" placeholder="e.g. Himalayan Trek Adventure" />
        <Input label="Destination" placeholder="e.g. Pokhara, Nepal" />
      </div>

      <Input label="Starting Location" placeholder="e.g. Kathmandu, Nepal" />

      <Select label="Travel Category" options={TRAVEL_CATEGORIES.map(c => ({ value: c.value, label: c.label }))} placeholder="Select category" />

      <Select label="Travel Style" options={TRAVEL_STYLES.map(s => ({ value: s.value, label: s.label }))} placeholder="Select travel style" />

      <TextArea label="Trip Description" placeholder="Describe your trip in detail..." rows={5} />
    </div>
  );
};