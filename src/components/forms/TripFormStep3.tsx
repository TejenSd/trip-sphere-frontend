import { ImageUploader } from '@/components/forms/ImageUploader';

export const TripFormStep3 = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Itinerary & Photos</h2>
      <p className="text-slate-600">Plan your journey day by day</p>
      <ImageUploader value={[]} onChange={() => {}} label="Cover Image & Gallery" maxFiles={10} />
    </div>
  );
};