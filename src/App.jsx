import { useState } from "react";
import Stepper from "./components/Stepper";
import UserInfo from "./components/UserInfo";
import PlanSelection from "./components/PlanSelection";
import AddonsSelection from "./components/AddonsSelection";
import Summary from "./components/Summary";

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showYearlyPrices, setShowYearlyPrices] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState("arcade");
  const [selectedAddons, setSelectedAddons] = useState([]);

  console.log(selectedAddons);

  const handleNavigateBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleNavigateForward = () => {
    setCurrentStep(currentStep + 1);
  };

  return (
    <main>
      <section className="md:flex">
        {/* ------- Stepper -------  */}
        <Stepper currentStep={currentStep} />
        {/* ------- Content -------  */}
        <div className="md:min-h-150 w-full">
          {currentStep === 1 ? (
            <>
              <UserInfo setCurrentStep={setCurrentStep} />
              <div className="bg-white  flex justify-end fixed bottom-0 left-0 w-full pt-4 pb-4 pr-4">
                <button
                  form="personal-info-form"
                  className="text-white bg-blue-950 p-2 body-md-medium rounded-sm"
                >
                  Next Step
                </button>
              </div>
            </>
          ) : null}
          {currentStep === 2 ? (
            <>
              <PlanSelection
                showYearlyPrices={showYearlyPrices}
                setShowYearlyPrices={setShowYearlyPrices}
                selectedPlan={selectedPlan}
                setSelectedPlan={setSelectedPlan}
              />
              <div className="bg-white p-4 flex justify-between items-center fixed bottom-0 w-full">
                <button onClick={handleNavigateBack}>Go Back</button>
                <button onClick={handleNavigateForward}>Next Step</button>
              </div>
            </>
          ) : null}
          {currentStep === 3 ? (
            <>
              <AddonsSelection
                showYearlyPrices={showYearlyPrices}
                handleNavigateForward={handleNavigateForward}
                selectedAddons={selectedAddons}
                setSelectedAddons={setSelectedAddons}
              />
              <div className="bg-white p-4 flex justify-between items-center fixed bottom-0 w-full">
                <button onClick={handleNavigateBack}>Go Back</button>
                <button form="addons-selection-form">Next Step</button>
              </div>
            </>
          ) : null}
          {currentStep === 4 ? (
            <>
              <Summary
                selectedPlan={selectedPlan}
                showYearlyPrices={showYearlyPrices}
              />
              <div className="bg-white p-4 flex justify-between items-center fixed bottom-0 w-full">
                <button onClick={handleNavigateBack}>Go Back</button>
                <button>Confirm</button>
              </div>
            </>
          ) : null}
        </div>
      </section>
    </main>
  );
};

export default App;
