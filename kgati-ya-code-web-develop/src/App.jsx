import React, { useState, useMemo } from 'react';
import { Image, Sparkles, LayoutGrid, CreditCard, Send, Check, ChevronRight } from 'lucide-react';
import KgatiLogo from './assets/kgati-logo.png';

// Define the steps for the AI Shop Builder workflow
const STEPS = [
  { id: 1, name: 'Product Idea & Images', icon: Image, description: 'Upload product visuals and define core features.' },
  { id: 2, name: 'AI Content Generation', icon: Sparkles, description: 'Generate engaging product descriptions and marketing copy.' },
  { id: 3, name: 'Website Configuration', icon: LayoutGrid, description: 'Customize theme, layout, and sections in the visual editor.' },
  { id: 4, name: 'Payment Setup', icon: CreditCard, description: 'Integrate Stripe or other payment gateways securely.' },
  { id: 5, name: 'Publish & Market', icon: Send, description: 'Deploy your store and schedule social media campaigns.' },
];

// Map of icon names to components for dynamic rendering
const Icons = { Image, Sparkles, LayoutGrid, CreditCard, Send, Check };

// --- Step Content Components ---

// Placeholder component for Step 1
const Step1ProductIdea = ({ nextStep }) => (
  <div className="content-container">
    <h3 className="content-title">Step 1: Define Your Product</h3>
    <p className="content-subtitle">Start by uploading high-quality product images. The AI will use these to generate content.</p>
    <div className="flex-layout">
      <div className="image-upload-area">
        <Image className="icon-center icon-indigo mb-2" />
        <p className="text-indigo font-medium">Click or Drag to Upload Images</p>
        <p className="text-sm text-indigo-light">Up to 5 files, 5MB max.</p>
      </div>
      <div className="flex-1 space-y-3">
        <input type="text" placeholder="Product Name (e.g., 'Eco-Friendly Smart Mug')" className="input-field" />
        <textarea placeholder="Key Features (bullet points help the AI)" rows="3" className="input-field"></textarea>
      </div>
    </div>
    <button
      onClick={nextStep}
      className="button-primary float-right mt-8"
    >
      Generate Content <ChevronRight className="w-5 h-5 ml-2" />
    </button>
  </div>
);

// Placeholder component for Step 2
const Step2AICreation = ({ nextStep }) => (
  <div className="content-container">
    <h3 className="content-title">Step 2: Review AI Content</h3>
    <p className="content-subtitle">The AI has generated descriptions, titles, and SEO tags based on your input.</p>
    <div className="ai-content-box">
      <h4 className="font-medium text-lg text-indigo flex items-center"><Sparkles className="w-5 h-5 mr-2" /> AI-Generated Description</h4>
      <textarea
        rows="6"
        className="input-field bg-white"
        defaultValue="Introducing the revolutionary Eco-Friendly Smart Mug, crafted from recycled ocean plastic. Featuring dynamic temperature control and a 12-hour battery life, it’s the sustainable way to keep your beverage perfect, sip after sip. Join the future of conscious consumption."
      ></textarea>
      <div className="text-right">
         <button className="text-sm text-indigo hover:text-indigo-dark font-medium">Regenerate Content</button>
      </div>
    </div>
    <button
      onClick={nextStep}
      className="button-primary float-right mt-8"
    >
      Go to Builder <ChevronRight className="w-5 h-5 ml-2" />
    </button>
  </div>
);

// Placeholder component for later steps (3, 4, 5)
const PlaceholderStep = ({ step, nextStep }) => (
  <div className="content-container">
    <h3 className="content-title">Step {step.id}: {step.name}</h3>
    <p className="content-subtitle mb-8">{step.description}</p>

    <div className="placeholder-box">
      <step.icon className="icon-center icon-gray-dark mb-4" />
      <p className="text-lg font-medium text-gray-dark">Interface for {step.name} is currently under construction.</p>
      <p className="text-sm text-gray-light mt-2">In a real application, this view would contain the visual editor, payment form, or deployment tools.</p>
    </div>

    {step.id < STEPS.length && (
      <button
        onClick={nextStep}
        className="button-primary float-right mt-8"
      >
        Continue to Step {step.id + 1} <ChevronRight className="w-5 h-5 ml-2" />
      </button>
    )}
    {step.id === STEPS.length && (
       <button
        onClick={nextStep}
        className="button-finish float-right mt-8"
      >
        Finish Builder <Check className="w-5 h-5 ml-2" />
      </button>
    )}
  </div>
);


// --- Main Application Component ---

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = STEPS.find(step => step.id === currentStep);

  // Dynamically select the content component based on the current step
  const ContentComponent = useMemo(() => {
    switch (currentStep) {
      case 1: return <Step1ProductIdea nextStep={nextStep} />;
      case 2: return <Step2AICreation nextStep={nextStep} />;
      default: return <PlaceholderStep step={currentStepData} nextStep={nextStep} />;
    }
  }, [currentStep]);


  return (
    <>
      <style>
        {`
        /* Base Styles */
        :root {
            --color-indigo: #FF7F50; /* Coral Orange */
            --color-indigo-dark: #E66F42; /* Darker Coral Orange */
            --color-indigo-light: #FFA07A; /* Lighter Coral Orange */
            --color-emerald: #10b981;
            --color-emerald-dark: #059669;
            --color-gray-dark: #374151;
            --color-gray-light: #9ca3af;
            --color-gray-bg: #f3f4f6;
        }

        body {
            font-family: 'Inter', sans-serif;
            margin: 0;
            padding: 0;
            background-color: var(--color-gray-bg);
        }

        .app-container {
            min-height: 100vh;
            padding: 1rem; /* p-4 */
        }
        @media (min-width: 768px) { /* md:p-8 */
            .app-container {
                padding: 2rem;
            }
        }

        .main-card {
            max-width: 1536px; 
            margin: 0 auto;
            background-color: white;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            border-radius: 0.75rem;
            overflow: hidden;
        }

        /* Header */
        .header {
            padding: 1.5rem; /* p-6 */
            border-bottom: 1px solid #e5e7eb; /* border-b border-gray-200 */
            background-color: white;
        }
        .header-title {
            font-size: 1.875rem; /* text-3xl */
            font-weight: 800; /* font-extrabold */
            color: #1f2937; /* text-gray-900 */
            display: flex;
            align-items: center;
        }
        .header-icon {
            display: inline-block;
            width: 2rem; /* w-8 */
            height: 2rem; /* h-8 */
            color: var(--color-indigo);
            margin-right: 0.5rem; /* mr-2 */
        }
        .header-subtitle {
            font-size: 0.875rem; /* text-sm */
            color: var(--color-gray-light);
            margin-top: 0.25rem; /* mt-1 */
        }

        /* Main Layout */
        .main-layout {
            display: flex;
            flex-direction: column; /* flex-col */
            min-height: 70vh;
        }
        @media (min-width: 768px) { /* md:flex-row */
            .main-layout {
                flex-direction: row;
            }
        }

        /* Sidebar */
        .sidebar {
            padding: 1.5rem; /* p-6 */
            background-color: #f9fafb; /* bg-gray-50 */
            border-right: none; /* Default for mobile */
        }
        @media (min-width: 768px) { /* md:w-1/4, md:border-r */
            .sidebar {
                width: 25%;
                border-right: 1px solid #e5e7eb;
            }
        }
        .sidebar-title {
            font-size: 1.25rem; /* text-xl */
            font-weight: 700; /* font-bold */
            margin-bottom: 1rem; /* mb-4 */
            color: var(--color-gray-dark);
        }
        .sidebar-nav {
            display: flex;
            flex-direction: column;
            gap: 0.75rem; /* space-y-3 */
        }

        /* Sidebar Step Button Base */
        .step-button {
            width: 100%;
            text-align: left;
            padding: 0.75rem; /* p-3 */
            border-radius: 0.75rem; /* rounded-xl */
            transition: all 300ms;
            display: flex;
            align-items: center;
            gap: 0.75rem; /* space-x-3 */
            border: none;
            cursor: pointer;
        }

        /* Sidebar Step Button States */
        .step-button:hover {
            background-color: #f3f4f6; /* hover:bg-gray-100 */
        }
        .step-button.active {
            background-color: var(--color-indigo);
            color: white;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* shadow-lg */
            transform: scale(1.02);
        }
        .step-button.completed {
            background-color: #ecfdf5; /* bg-emerald-50 */
            color: var(--color-emerald-dark); /* text-emerald-800 */
        }
        .step-button.completed:hover {
            background-color: #d1fae5; /* hover:bg-emerald-100 */
        }
        .step-button:not(.active):not(.completed) {
            background-color: white;
            color: #4b5563; /* text-gray-600 */
        }

        /* Step Circle */
        .step-circle {
            width: 2rem; /* w-8 */
            height: 2rem; /* h-8 */
            border-radius: 9999px; /* rounded-full */
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700; /* font-bold */
            font-size: 0.875rem; /* text-sm */
            border-width: 2px;
        }
        .step-button.active .step-circle {
            border-color: white;
        }
        .step-button.completed .step-circle {
            border-color: var(--color-emerald);
            background-color: white;
        }
        .step-button:not(.active):not(.completed) .step-circle {
            border-color: #d1d5db; /* border-gray-300 */
            background-color: white;
            color: #6b7280; /* text-gray-500 */
        }

        /* Step Text */
        .step-name {
            font-weight: 600; /* font-semibold */
            font-size: 0.875rem; /* text-sm */
        }
        .step-button.active .step-name { color: white; }
        .step-button.completed .step-name { color: var(--color-gray-dark); }
        .step-button:not(.active):not(.completed) .step-name { color: var(--color-gray-dark); }


        .step-desc {
            font-size: 0.75rem; /* text-xs */
        }
        .step-button.active .step-desc { color: var(--color-indigo-light); }
        .step-button.completed .step-desc { color: #6b7280; } /* text-gray-500 */
        .step-button:not(.active):not(.completed) .step-desc { color: #6b7280; }

        /* Sidebar Back Button (Desktop) */
        .desktop-back-btn {
            margin-top: 1.5rem; /* mt-6 */
            display: none;
        }
        @media (min-width: 768px) {
            .desktop-back-btn {
                display: block;
            }
        }
        .desktop-back-btn button {
            width: 100%;
            padding: 0.5rem 0; /* py-2 */
            background-color: #e5e7eb; /* bg-gray-200 */
            color: var(--color-gray-dark);
            font-weight: 500;
            border-radius: 0.5rem; /* rounded-lg */
            transition: background-color 200ms;
            border: none;
            cursor: pointer;
        }
        .desktop-back-btn button:hover:not(:disabled) {
            background-color: #d1d5db; /* hover:bg-gray-300 */
        }
        .desktop-back-btn button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }


        /* Content Pane */
        .content-pane {
            padding: 1rem; /* p-4 */
            background-color: white;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        @media (min-width: 768px) {
            .content-pane {
                width: 75%; /* md:w-3/4 */
                padding: 2rem; /* md:p-8 */
            }
        }

        .content-grow {
            flex-grow: 1;
        }
        .content-container {
            padding: 1.5rem; /* p-6 */
        }
        .content-title {
            font-size: 1.5rem; /* text-2xl */
            font-weight: 600; /* font-semibold */
            margin-bottom: 1rem; /* mb-4 */
            color: #1f2937; /* text-gray-800 */
        }
        .content-subtitle {
            color: #4b5563; /* text-gray-600 */
            margin-bottom: 1.5rem; /* mb-6 */
        }

        /* Form Elements */
        .flex-layout {
            display: flex;
            flex-direction: column;
            gap: 1.5rem; /* gap-6 */
        }
        @media (min-width: 768px) {
             .flex-layout {
                flex-direction: row;
            }
        }

        .flex-1 {
            flex: 1;
        }

        .image-upload-area {
            flex: 1;
            padding: 1rem; /* p-4 */
            border: 2px dashed var(--color-indigo-light);
            border-radius: 0.5rem; /* rounded-lg */
            background-color: #f5f5ff; /* bg-indigo-50 */
            text-align: center;
            transition: background-color 150ms;
            cursor: pointer;
        }
        .image-upload-area:hover {
            background-color: #e0e7ff; /* hover:bg-indigo-100 */
        }
        .icon-center {
            width: 2rem;
            height: 2rem;
            margin-left: auto;
            margin-right: auto;
        }
        .icon-indigo {
            color: var(--color-indigo);
        }
        .icon-gray-dark {
            color: var(--color-gray-light);
        }
        .text-indigo {
            color: var(--color-indigo-dark);
        }
        .text-indigo-light {
            color: var(--color-indigo-light);
        }
        .text-sm {
            font-size: 0.875rem;
        }

        .space-y-3 > * + * {
            margin-top: 0.75rem;
        }

        .input-field {
            width: 100%;
            padding: 0.75rem; /* p-3 */
            border: 1px solid #d1d5db;
            border-radius: 0.5rem; /* rounded-lg */
            outline: none;
            transition: border-color 200ms, box-shadow 200ms;
        }
        .input-field:focus {
            border-color: var(--color-indigo);
            box-shadow: 0 0 0 1px var(--color-indigo);
        }

        /* Buttons */
        .button-base {
            padding: 0.75rem 1.5rem; /* px-6 py-3 */
            font-weight: 600; /* font-semibold */
            border-radius: 0.5rem; /* rounded-lg */
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06); /* shadow-md */
            transition: background-color 200ms;
            display: flex;
            align-items: center;
            border: none;
            cursor: pointer;
        }
        .button-primary {
            composes: button-base;
            background-color: var(--color-indigo);
            color: white;
        }
        .button-primary:hover {
            background-color: var(--color-indigo-dark);
        }
        .button-finish {
            composes: button-base;
            background-color: var(--color-emerald);
            color: white;
        }
        .button-finish:hover {
            background-color: var(--color-emerald-dark);
        }
        .float-right {
            float: right;
        }
        .mt-8 {
            margin-top: 2rem;
        }

        /* Step 2 Content */
        .ai-content-box {
            background-color: #f9fafb; /* bg-gray-50 */
            padding: 1rem; /* p-4 */
            border-radius: 0.5rem; /* rounded-lg */
            border: 1px solid #e5e7eb; /* border-gray-200 */
        }
        .ai-content-box .text-right {
            text-align: right;
        }

        /* Placeholder Step */
        .placeholder-box {
            background-color: white;
            padding: 2rem; /* p-8 */
            border: 1px solid #e5e7eb;
            border-radius: 0.75rem; /* rounded-xl */
            box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06); /* shadow-inner */
            text-align: center;
        }
        .text-gray-dark {
            color: var(--color-gray-dark);
        }
        .text-gray-light {
            color: var(--color-gray-light);
        }

        /* Mobile Navigation Footer */
        .mobile-nav-footer {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background-color: white;
            border-top: 1px solid #e5e7eb;
            padding: 1rem;
            box-shadow: 0 -10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 10;
        }
        .mobile-nav-footer .flex {
            display: flex;
            justify-content: space-between;
        }
        .mobile-nav-footer button {
            flex: 1;
            padding: 0.5rem 0;
            font-weight: 500;
            border-radius: 0.5rem;
            transition: background-color 200ms;
            border: none;
            cursor: pointer;
        }
        .mobile-nav-footer .back-btn {
            margin-right: 0.5rem;
            background-color: #e5e7eb;
            color: var(--color-gray-dark);
        }
        .mobile-nav-footer .next-btn {
            margin-left: 0.5rem;
            background-color: var(--color-indigo);
            color: white;
        }
        .mobile-nav-footer button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        /* Hide mobile footer and desktop back button on desktop */
        @media (min-width: 768px) {
            .mobile-nav-footer {
                position: static;
                border-top: none;
                box-shadow: none;
                display: none;
            }

            .header-logo {
                display: inline-block;
                width: 12rem; /* Slightly smaller than 3rem to fit better */
                height: auto;
                margin-right: 0.5rem; /* mr-2 */
           }
        }
        
        `}
      </style>
      <div className="app-container">
        <div className="main-card">
          
          {/* Header Title */}
          <div className="header">
            <h1 className="header-title">
              <img src={KgatiLogo} alt="kgati logo" className="header-logo" />
              AI Shop Builder: New Product Workflow
            </h1>
            <p className="header-subtitle">
              Build, configure, and launch your e-commerce product in 5 simple steps.
            </p>
          </div>

          {/* Main Content Area: Sidebar + Editor */}
          <div className="main-layout">
            
            {/* Sidebar Step Tracker (Responsive) */}
            <div className="sidebar">
              <h2 className="sidebar-title">Workflow Progress</h2>
              <nav className="sidebar-nav">
                {STEPS.map((step) => {
                  const isCompleted = step.id < currentStep;
                  const isActive = step.id === currentStep;
                  const className = `step-button ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
                  
                  return (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(step.id)}
                      className={className}
                    >
                      <div className="step-circle">
                        {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                      </div>
                      <div>
                        <p className="step-name">{step.name}</p>
                        <p className="step-desc">{step.description.split(' ').slice(0, 5).join(' ')}...</p>
                      </div>
                    </button>
                  );
                })}
              </nav>
              {/* Back Button for non-mobile views */}
               <div className="desktop-back-btn">
                  <button
                      onClick={prevStep}
                      disabled={currentStep === 1}
                  >
                      &larr; Back
                  </button>
               </div>
            </div>
            
            {/* Main Content Pane */}
            <div className="content-pane">
              <div className="content-grow">
                  {ContentComponent}
              </div>
              
              {/* Mobile Navigation Footer */}
              <div className="mobile-nav-footer">
                  <div className="flex">
                      <button
                          onClick={prevStep}
                          disabled={currentStep === 1}
                          className="back-btn"
                      >
                          &larr; Back
                      </button>
                      <button
                          onClick={nextStep}
                          disabled={currentStep === STEPS.length}
                          className="next-btn"
                      >
                          Next Step {currentStep < STEPS.length ? `(${currentStep + 1})` : ''}
                      </button>
                  </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default App;