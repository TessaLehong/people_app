import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Banknote } from 'lucide-react';

const locationTypes = [
  { id: 'hospital', label: 'Hospital', icon: '🏥' },
  { id: 'clinic', label: 'Clinic', icon: '🏨' },
  { id: 'home_affairs', label: 'Home Affairs', icon: '🏛️' },
  { id: 'car_guard', label: 'Car Guard', icon: '🛡️' },
  { id: 'other', label: 'Other', icon: '📍' },
] as const;

const waitTimes = [
  '1-2 hours',
  '2-3 hours',
  '3-4 hours',
  '4-5 hours',
  '5+ hours',
];

export function CreateRequest() {
  const navigate = useNavigate();
  const { createJob } = useApp();
  
  const [locationType, setLocationType] = useState<typeof locationTypes[number]['id']>('hospital');
  const [location, setLocation] = useState('');
  const [waitTime, setWaitTime] = useState(waitTimes[1]);
  const [payAmount, setPayAmount] = useState('150');

  const handleSubmit = () => {
    if (!location.trim()) return;
    
    createJob({
      location: location.trim(),
      locationType,
      estimatedWaitTime: waitTime,
      payAmount: parseInt(payAmount) || 100,
    });
    
    navigate('/client/searching');
  };

  return (
    <Layout title="Create Request" showBack onBack={() => navigate('/client')}>
      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-foreground">Location Type</Label>
          <div className="grid grid-cols-2 gap-2">
            {locationTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setLocationType(type.id)}
                className={`flex items-center gap-2 rounded-xl border-2 p-3 text-left transition-all ${
                  locationType === type.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <span className="text-2xl">{type.icon}</span>
                <span className="font-medium text-foreground">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-foreground">
            <MapPin className="mr-1 inline h-4 w-4" />
            Specific Location
          </Label>
          <Input
            id="location"
            placeholder="e.g., Johannesburg General Hospital"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="h-12"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-foreground">
            <Clock className="mr-1 inline h-4 w-4" />
            Estimated Wait Time
          </Label>
          <div className="flex flex-wrap gap-2">
            {waitTimes.map((time) => (
              <button
                key={time}
                onClick={() => setWaitTime(time)}
                className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition-all ${
                  waitTime === time
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-foreground hover:border-primary/50'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="pay" className="text-foreground">
            <Banknote className="mr-1 inline h-4 w-4" />
            Payment Amount (ZAR)
          </Label>
          <Input
            id="pay"
            type="number"
            min="50"
            step="10"
            value={payAmount}
            onChange={(e) => setPayAmount(e.target.value)}
            className="h-12"
          />
          <p className="text-xs text-muted-foreground">
            Minimum R50. Higher pay attracts workers faster.
          </p>
        </div>

        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <h3 className="mb-2 font-semibold text-foreground">Summary</h3>
            <div className="space-y-1 text-sm">
              <p className="text-muted-foreground">
                📍 {location || 'Location not set'}
              </p>
              <p className="text-muted-foreground">⏱️ {waitTime}</p>
              <p className="font-medium text-success">💰 R{payAmount}</p>
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={handleSubmit}
          disabled={!location.trim()}
          className="h-14 w-full text-lg gradient-primary shadow-lg"
        >
          Find a Worker
        </Button>
      </div>
    </Layout>
  );
}
