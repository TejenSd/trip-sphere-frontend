import { Input } from '@/components/common/Input';

export const TripFormStep2 = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Dates & Budget</h2>
      <p className="text-slate-600">When and how much?</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input type="date" label="Departure Date" />
        <Input type="date" label="Return Date" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input type="number" label="Budget Per Person ($)" placeholder="0" />
        <Input type="number" label="Max Participants" placeholder="10" />
      </div>
    </div>
  );
};