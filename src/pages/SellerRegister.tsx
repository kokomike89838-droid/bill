import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, CreditCard, Store, User, Building2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Step components
const WelcomeStep = ({ onNext }: { onNext: () => void }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Welcome to KorexPrimeseller</h2>
    <p className="text-gray-600">
      To begin selling on KorexPrime, we need to collect some information from you. 
      This process will take approximately 5-10 minutes.
    </p>
    <div className="rounded-lg bg-blue-50 p-4 border border-blue-100">
      <h3 className="font-semibold text-blue-900 mb-2">What you'll need:</h3>
      <ul className="list-disc list-inside space-y-1 text-blue-800 text-sm">
        <li>Business and contact address</li>
        <li>Mobile or telephone number</li>
        <li>Chargeable credit card (for subscription fees)</li>
      </ul>
    </div>
    <Button onClick={onNext} className="w-full md:w-auto">Begin Registration</Button>
  </div>
);

const BusinessInfoStep = ({ onNext, onBack, data, onChange }: any) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Business Information</h2>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Business Location</label>
        <select 
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          value={data.businessLocation}
          onChange={(e) => onChange('businessLocation', e.target.value)}
        >
          <option value="">Select a country</option>
          <option value="US">United States</option>
          <option value="UK">United Kingdom</option>
          <option value="CA">Canada</option>
          <option value="NG">Nigeria</option>
          <option value="IN">India</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Business Type</label>
        <select 
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          value={data.businessType}
          onChange={(e) => onChange('businessType', e.target.value)}
        >
          <option value="">Select an entity type</option>
          <option value="public">State-owned business</option>
          <option value="listed">Publicly-listed business</option>
          <option value="private">Privately-owned business</option>
          <option value="charity">Charity</option>
          <option value="individual">None, I am an individual</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Business Name</label>
        <input 
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          placeholder="Enter your business name"
          value={data.businessName}
          onChange={(e) => onChange('businessName', e.target.value)}
        />
      </div>
    </div>
    <div className="flex justify-between pt-4">
      <Button variant="outline" onClick={onBack}>Back</Button>
      <Button onClick={onNext} disabled={!data.businessLocation || !data.businessType || !data.businessName}>Next</Button>
    </div>
  </div>
);

const SellerInfoStep = ({ onNext, onBack, data, onChange }: any) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Seller Information</h2>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label className="block text-sm font-medium text-gray-700">First Name</label>
        <input 
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          value={data.firstName}
          onChange={(e) => onChange('firstName', e.target.value)}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Last Name</label>
        <input 
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          value={data.lastName}
          onChange={(e) => onChange('lastName', e.target.value)}
        />
      </div>
    </div>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Street Address</label>
        <input 
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          value={data.address}
          onChange={(e) => onChange('address', e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">City</label>
          <input 
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
            value={data.city}
            onChange={(e) => onChange('city', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Zip/Postal Code</label>
          <input 
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
            value={data.zipCode}
            onChange={(e) => onChange('zipCode', e.target.value)}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Phone Number</label>
        <input 
          type="tel"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          placeholder="+1 (555) 000-0000"
          value={data.phone}
          onChange={(e) => onChange('phone', e.target.value)}
        />
        <p className="mt-1 text-xs text-gray-500">We will send you a verification code.</p>
      </div>
    </div>
    <div className="flex justify-between pt-4">
      <Button variant="outline" onClick={onBack}>Back</Button>
      <Button onClick={onNext} disabled={!data.firstName || !data.lastName || !data.address || !data.phone}>Next</Button>
    </div>
  </div>
);

const BillingStep = ({ onNext, onBack, data, onChange }: any) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Billing Information</h2>
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
      <div className="flex">
        <div className="ml-3">
          <p className="text-sm text-yellow-700">
            A valid credit card is required for the monthly professional selling plan fee of <strong>$39.99</strong>. 
            Your card will be charged upon successful verification.
          </p>
        </div>
      </div>
    </div>
    <div className="rounded-md bg-gray-50 p-4 border border-gray-200">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Card Number</label>
          <div className="relative mt-1 rounded-md shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <CreditCard className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full rounded-md border border-gray-300 pl-10 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              placeholder="0000 0000 0000 0000"
              value={data.cardNumber}
              onChange={(e) => onChange('cardNumber', e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Expiration Date</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              placeholder="MM/YY"
              value={data.cardExpiry}
              onChange={(e) => onChange('cardExpiry', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">CVC</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              placeholder="123"
              value={data.cardCvc}
              onChange={(e) => onChange('cardCvc', e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Cardholder Name</label>
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
            value={data.cardName}
            onChange={(e) => onChange('cardName', e.target.value)}
          />
        </div>
      </div>
    </div>
    <div className="flex justify-between pt-4">
      <Button variant="outline" onClick={onBack}>Back</Button>
      <Button onClick={onNext} disabled={!data.cardNumber || !data.cardExpiry || !data.cardCvc || !data.cardName}>Next</Button>
    </div>
  </div>
);

const StoreStep = ({ onSubmit, onBack, data, onChange }: any) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Store Information</h2>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Store Name</label>
        <input 
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
          placeholder="Enter a unique store name"
          value={data.storeName}
          onChange={(e) => onChange('storeName', e.target.value)}
        />
        <p className="mt-1 text-xs text-gray-500">This is the name customers will see on KorexPrime.</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Do you have Universal Product Codes (UPCs) for all your products?</label>
        <div className="mt-2 space-x-4">
          <label className="inline-flex items-center">
            <input 
              type="radio" 
              className="form-radio text-indigo-600" 
              name="hasUpc" 
              checked={data.hasUpc === true}
              onChange={() => onChange('hasUpc', true)}
            />
            <span className="ml-2">Yes</span>
          </label>
          <label className="inline-flex items-center">
            <input 
              type="radio" 
              className="form-radio text-indigo-600" 
              name="hasUpc" 
              checked={data.hasUpc === false}
              onChange={() => onChange('hasUpc', false)}
            />
            <span className="ml-2">No</span>
          </label>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Are you the manufacturer or brand owner?</label>
        <div className="mt-2 space-x-4">
          <label className="inline-flex items-center">
            <input 
              type="radio" 
              className="form-radio text-indigo-600" 
              name="isManufacturer" 
              checked={data.isManufacturer === true}
              onChange={() => onChange('isManufacturer', true)}
            />
            <span className="ml-2">Yes</span>
          </label>
          <label className="inline-flex items-center">
            <input 
              type="radio" 
              className="form-radio text-indigo-600" 
              name="isManufacturer" 
              checked={data.isManufacturer === false}
              onChange={() => onChange('isManufacturer', false)}
            />
            <span className="ml-2">No</span>
          </label>
          <label className="inline-flex items-center">
            <input 
              type="radio" 
              className="form-radio text-indigo-600" 
              name="isManufacturer" 
              checked={data.isManufacturer === 'some'}
              onChange={() => onChange('isManufacturer', 'some')}
            />
            <span className="ml-2">Some of them</span>
          </label>
        </div>
      </div>
    </div>
    <div className="flex justify-between pt-4">
      <Button variant="outline" onClick={onBack}>Back</Button>
      <Button onClick={onSubmit} disabled={!data.storeName}>Complete Registration</Button>
    </div>
  </div>
);

const SuccessStep = () => {
  const navigate = useNavigate();
  
  return (
    <div className="text-center space-y-6 py-10">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <Check className="h-10 w-10 text-green-600" />
      </div>
      <h2 className="text-3xl font-bold text-gray-900">Registration Complete!</h2>
      <p className="text-gray-600 max-w-md mx-auto">
        Welcome to KorexPrimeseller Central. Your account has been created and your subscription is active. You can now start listing your products.
      </p>
      <div className="pt-6">
        <Button onClick={() => navigate('/seller/dashboard')}>Go to Seller Dashboard</Button>
      </div>
    </div>
  );
};

export const SellerRegister = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessLocation: '',
    businessType: '',
    businessName: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
    storeName: '',
    hasUpc: null,
    isManufacturer: null,
  });

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  const handleSubmit = () => {
    // Here you would typically send data to backend
    console.log('Submitting seller application:', formData);
    nextStep();
  };

  const steps = [
    { id: 1, name: 'Welcome', icon: User },
    { id: 2, name: 'Business', icon: Building2 },
    { id: 3, name: 'Seller', icon: User },
    { id: 4, name: 'Billing', icon: CreditCard },
    { id: 5, name: 'Store', icon: Store },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Korex<span className="text-indigo-600">Primeseller</span> Central
          </h1>
          <p className="mt-2 text-lg text-gray-600">Start your selling journey today</p>
        </div>

        {/* Progress Bar */}
        {step < 6 && (
          <div className="mb-8">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 h-0.5 w-full bg-gray-200 -z-10" />
              {steps.map((s) => {
                const Icon = s.icon;
                const isActive = s.id === step;
                const isCompleted = s.id < step;
                
                return (
                  <div key={s.id} className="flex flex-col items-center bg-gray-50 px-2">
                    <div 
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                        isActive ? 'border-indigo-600 bg-white text-indigo-600' :
                        isCompleted ? 'border-indigo-600 bg-indigo-600 text-white' :
                        'border-gray-300 bg-white text-gray-400'
                      }`}
                    >
                      {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </div>
                    <span className={`mt-2 text-xs font-medium ${isActive || isCompleted ? 'text-indigo-600' : 'text-gray-500'}`}>
                      {s.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Form Content */}
        <div className="rounded-xl bg-white p-8 shadow-lg">
          {step === 1 && <WelcomeStep onNext={nextStep} />}
          {step === 2 && <BusinessInfoStep onNext={nextStep} onBack={prevStep} data={formData} onChange={handleChange} />}
          {step === 3 && <SellerInfoStep onNext={nextStep} onBack={prevStep} data={formData} onChange={handleChange} />}
          {step === 4 && <BillingStep onNext={nextStep} onBack={prevStep} data={formData} onChange={handleChange} />}
          {step === 5 && <StoreStep onSubmit={handleSubmit} onBack={prevStep} data={formData} onChange={handleChange} />}
          {step === 6 && <SuccessStep />}
        </div>
      </div>
    </div>
  );
};
