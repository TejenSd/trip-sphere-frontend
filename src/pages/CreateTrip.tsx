import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TripFormWizard } from '@/components/forms/TripFormWizard';
import { useCreateTrip } from '@/hooks/useTrips';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'react-hot-toast';

export const CreateTrip = () => {
  const { isAuthenticated } = useAuth();
  const { mutate: createTrip } = useCreateTrip();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-16 pb-12 flex items-center justify-center">
        <Navbar />
        <div className="max-w-lg w-full px-4 text-center">
          <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-6 text-rose-600">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">Sign in to create trips</h3>
          <p className="text-slate-500 mb-6">You need to be logged in to create and publish trips.</p>
          <button onClick={() => navigate('/login')} className="px-6 py-2 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors">
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (data: any) => {
    createTrip(data, {
      onSuccess: () => {
        toast.success('Trip created successfully!');
        navigate(`/trips/${data.id}`);
      },
      onError: () => {
        toast.error('Failed to create trip. Please try again.');
      },
    });
  };

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Create a New Trip</h1>
            <p className="text-slate-600">Share your travel plans with the community</p>
          </div>
          <button
            onClick={() => navigate('/explore')}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
          >
            ← Back to Explore
          </button>
        </div>

        <div className="max-w-2xl mx-auto">
          <TripFormWizard onSubmit={handleSubmit} />
        </div>
      </div>

      <Footer />
    </div>
  );
};