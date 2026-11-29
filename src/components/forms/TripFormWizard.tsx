import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, ArrowLeft, Calendar, Edit, Image, FileText, ChevronRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { TextArea } from '@/components/common/TextArea';
import { Select } from '@/components/common/Select';
import { ImageUploader } from '@/components/forms/ImageUploader';
import { createTripSchema, type CreateTripFormData } from '@/utils/validation';
import { TRAVEL_CATEGORIES, TRAVEL_STYLES } from '@/utils/constants';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/common/Card';
import type { CreateTripData } from '@/types/trip';
import { cn } from '@/utils/cn';

const STEPS = [
  { id: 'basic', label: 'Trip Details', icon: FileText },
  { id: 'dates', label: 'Dates & Budget', icon: Calendar },
  { id: 'itinerary', label: 'Itinerary', icon: Edit },
  { id: 'images', label: 'Photos', icon: Image },
  { id: 'publish', label: 'Review & Publish', icon: ChevronRight },
] as const;

type StepId = (typeof STEPS)[number]['id'];

interface TripFormWizardProps {
  onSubmit: (data: CreateTripData) => void;
  initialData?: Partial<CreateTripData>;
}

export const TripFormWizard: React.FC<TripFormWizardProps> = ({ onSubmit, initialData }) => {
  const [currentStep, setCurrentStep] = useState<StepId>('basic');
  const [itineraryDays, setItineraryDays] = useState<Array<{
    dayNumber: number;
    title: string;
    description: string;
    activities: string[];
    accommodation?: string;
    transportation?: string;
    estimatedCost?: number;
  }>>([{ dayNumber: 1, title: '', description: '', activities: [] }]);

  const form = useForm<CreateTripFormData>({
    resolver: zodResolver(createTripSchema),
    defaultValues: {
      title: '',
      destination: '',
      startingLocation: '',
      departureDate: '',
      returnDate: '',
      budgetPerPerson: 0,
      maxParticipants: 1,
      category: '',
      description: '',
      travelStyle: 'MID_RANGE',
      ...initialData,
    },
  });

  const isLastStep = currentStep === STEPS[STEPS.length - 1].id;
  const isFirstStep = currentStep === STEPS[0].id;
  const stepIndex = STEPS.findIndex((s) => s.id === currentStep);
  const currentStepConfig = STEPS[stepIndex];

  const handlePrev = () => {
    if (stepIndex > 0) setCurrentStep(STEPS[stepIndex - 1].id);
  };

  const handleNext = () => {
    if (stepIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[stepIndex + 1].id);
    } else {
      form.handleSubmit((data) => {
        const payload: CreateTripData = {
          ...data,
          destinationId: 1,
          categoryId: 1,
          travelStyle: data.travelStyle as any,
          itinerary: itineraryDays.map((d, i) => ({
            dayNumber: i + 1,
            title: d.title,
            description: d.description,
            activities: d.activities.filter(Boolean),
            accommodation: d.accommodation || undefined,
            transportation: d.transportation || undefined,
            estimatedCost: d.estimatedCost,
          })),
          coverImage: null,
          galleryImages: [],
          status: 'DRAFT',
        };
        onSubmit(payload);
      })();
    }
  };

  const addItineraryDay = () => {
    setItineraryDays([...itineraryDays, { dayNumber: itineraryDays.length + 1, title: '', description: '', activities: [] }]);
  };

  const removeItineraryDay = (index: number) => {
    setItineraryDays(itineraryDays.filter((_, i) => i !== index).map((d, i) => ({ ...d, dayNumber: i + 1 })));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Step {stepIndex + 1} of {STEPS.length}</span>
          <span className="text-sm font-medium text-slate-900">{currentStepConfig.label}</span>
        </div>
        <div className="flex gap-1">
          {STEPS.map((step, i) => (
            <div key={step.id} className="flex-1 relative">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-px h-3 bg-slate-200" />
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border',
                  i <= stepIndex
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-slate-400 border-slate-200'
                )}
              >
                <step.icon className="h-3.5 w-3.5" />
              </div>
              <span className={cn('absolute -top-6 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap',
                i <= stepIndex ? 'text-primary-600 font-semibold' : 'text-slate-400'
              )}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden shadow-card-hover">
        <CardHeader className="pb-4">
          <h2 className="text-xl font-bold text-slate-900">{currentStepConfig.label}</h2>
        </CardHeader>

        <CardContent className="pb-0">
          <form onSubmit={form.handleSubmit(() => {})} className="space-y-6">
            {currentStep === 'basic' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Trip Title"
                    placeholder="e.g. Himalayan Trek Adventure"
                    {...form.register('title')}
                    error={form.formState.errors.title?.message}
                  />
                  <Input
                    label="Destination"
                    placeholder="e.g. Pokhara, Nepal"
                    {...form.register('destination')}
                    error={form.formState.errors.destination?.message}
                  />
                </div>
                <Input
                  label="Starting Location"
                  placeholder="e.g. Kathmandu, Nepal"
                  {...form.register('startingLocation')}
                  error={form.formState.errors.startingLocation?.message}
                />
                <Select
                  label="Travel Category"
                  options={TRAVEL_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
                  {...form.register('category')}
                  error={form.formState.errors.category?.message}
                />
                <Select
                  label="Travel Style"
                  options={TRAVEL_STYLES.map((s) => ({ value: s.value, label: s.label }))}
                  {...form.register('travelStyle')}
                  error={form.formState.errors.travelStyle?.message}
                />
                <TextArea
                  label="Trip Description"
                  placeholder="Describe your trip in detail..."
                  rows={5}
                  {...form.register('description')}
                  error={form.formState.errors.description?.message}
                />
              </>
            )}

            {currentStep === 'dates' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    type="date"
                    label="Departure Date"
                    {...form.register('departureDate')}
                    error={form.formState.errors.departureDate?.message}
                  />
                  <Input
                    type="date"
                    label="Return Date"
                    {...form.register('returnDate')}
                    error={form.formState.errors.returnDate?.message}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    type="number"
                    label="Budget Per Person ($)"
                    placeholder="0"
                    {...form.register('budgetPerPerson')}
                    error={form.formState.errors.budgetPerPerson?.message}
                  />
                  <Input
                    type="number"
                    label="Max Participants"
                    placeholder="10"
                    {...form.register('maxParticipants')}
                    error={form.formState.errors.maxParticipants?.message}
                  />
                </div>
              </>
            )}

            {currentStep === 'itinerary' && (
              <>
                <p className="text-sm text-slate-500 mb-6">Plan your day-wise itinerary</p>
                <div className="space-y-4">
                  {itineraryDays.map((day, index) => (
                    <div key={index} className="border border-slate-200 rounded-2xl p-5 bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2">
                          <span className="w-8 h-8 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-sm">
                            {day.dayNumber}
                          </span>
                          <h4 className="font-bold text-slate-900">Day {day.dayNumber}</h4>
                        </div>
                        <button
                          onClick={() => removeItineraryDay(index)}
                          className="text-slate-400 hover:text-rose-500"
                          disabled={itineraryDays.length === 1}
                        >
                          <span className="text-xs">🗑️</span>
                        </button>
                      </div>
                      <Input
                        label="Day Title"
                        placeholder="e.g. Trek to Base Camp"
                        value={day.title}
                        onChange={(e) => {
                          const next = [...itineraryDays];
                          next[index].title = e.target.value;
                          setItineraryDays(next);
                        }}
                        className="mb-4"
                      />
                      <TextArea
                        label="Description"
                        placeholder="What happens today?"
                        value={day.description}
                        onChange={(e) => {
                          const next = [...itineraryDays];
                          next[index].description = e.target.value;
                          setItineraryDays(next);
                        }}
                        rows={3}
                        className="mb-4"
                      />
                      <div className="flex gap-3">
                        <Input
                          label="Activities (comma separated)"
                          placeholder="Hiking, Village visit"
                          value={day.activities.join(', ')}
                          onChange={(e) => {
                            const next = [...itineraryDays];
                            next[index].activities = e.target.value.split(',').map(a => a.trim()).filter(Boolean);
                            setItineraryDays(next);
                          }}
                          className="flex-1"
                        />
                        <Input
                          label="Accommodation"
                          placeholder="Hotel name"
                          value={day.accommodation || ''}
                          onChange={(e) => {
                            const next = [...itineraryDays];
                            next[index].accommodation = e.target.value || undefined;
                            setItineraryDays(next);
                          }}
                        />
                      </div>
                      <div className="mt-4 flex gap-3">
                        <Input
                          label="Transportation"
                          placeholder="Bus, Jeep, Flight"
                          value={day.transportation || ''}
                          onChange={(e) => {
                            const next = [...itineraryDays];
                            next[index].transportation = e.target.value || undefined;
                            setItineraryDays(next);
                          }}
                          className="flex-1"
                        />
                        <Input
                          type="number"
                          label="Est. Cost ($)"
                          placeholder="0"
                          value={day.estimatedCost || ''}
                          onChange={(e) => {
                            const next = [...itineraryDays];
                            next[index].estimatedCost = e.target.value ? parseFloat(e.target.value) : undefined;
                            setItineraryDays(next);
                          }}
                        />
                      </div>
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addItineraryDay} className="w-full">
                    <span className="mr-2">+</span> Add Another Day
                  </Button>
                </div>
              </>
            )}

            {currentStep === 'images' && (
              <>
                <p className="text-sm text-slate-500 mb-6">Upload a cover image and gallery photos for your trip</p>
                <ImageUploader
                  value={[]}
                  onChange={() => {}}
                  label="Cover Image & Gallery"
                  maxFiles={10}
                />
              </>
            )}

            {currentStep === 'publish' && (
              <>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                  <h3 className="font-semibold text-slate-900 mb-4">Review before publishing</h3>
                  <div className="space-y-4 text-sm text-slate-600">
                    <div className="flex justify-between">
                      <span>Trip Title</span>
                      <span className="font-medium">{form.getValues('title')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Destination</span>
                      <span className="font-medium">{form.getValues('destination')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Travel Dates</span>
                      <span className="font-medium">{form.getValues('departureDate')} → {form.getValues('returnDate')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Budget Per Person</span>
                      <span className="font-medium">${form.getValues('budgetPerPerson')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Max Participants</span>
                      <span className="font-medium">{form.getValues('maxParticipants')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Travel Style</span>
                      <span className="font-medium">{form.getValues('travelStyle')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Itinerary Days</span>
                      <span className="font-medium">{itineraryDays.length}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-4">
                  <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                    I agree to the <span className="text-primary-600 hover:text-primary-700 font-medium">Terms of Service</span> and{' '}
                    <span className="text-primary-600 hover:text-primary-700 font-medium">Privacy Policy</span>
                  </label>
                </div>
              </>
            )}
          </form>
        </CardContent>

        <CardFooter className="flex justify-between items-center bg-white border-t-0">
          <div className="flex items-center gap-4 text-sm text-slate-500">
            {form.formState.errors.root && (
              <span className="text-rose-500 font-medium">{form.formState.errors.root.message}</span>
            )}
          </div>
          <div className="flex gap-3">
            {!isFirstStep && (
              <Button variant="outline" onClick={handlePrev} disabled={form.formState.isSubmitting}>
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
              </Button>
            )}
            {isLastStep ? (
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={!form.formState.isValid || form.formState.isSubmitting}
                className="px-8"
              >
                Publish Trip
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={!form.formState.isValid || form.formState.isSubmitting}
              >
                Continue <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};