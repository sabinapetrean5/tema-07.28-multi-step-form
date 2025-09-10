import PlanCard from "./PlanCard";
import { plans } from "./plans";

// Ce vrem acum?
// 1. daca dau click pe butonul "Arcade" vreau sa actualizez variabila de state selectedPlan a.i. sa fie egala cu "arcade"
// 2. daca dau click pe butonul "Advanced" vreau sa actualizez variabila de state selectedPlan a.i. sa fie egala cu "advanced"
// 3. daca dau click pe butonul "Pro" vreau sa actualizez variabila de state selectedPlan a.i. sa fie egala cu "pro"

const PlanSelection = ({
  showYearlyPrices,
  setShowYearlyPrices,
  selectedPlan,
  setSelectedPlan,
}) => {
  const handleChangeShownPrices = () => {
    const newValue = !showYearlyPrices;
    setShowYearlyPrices(newValue);
  };

  return (
    <div className="bg-white p-6 mx-4 max-w-sm position: absolute top-25 left-4 right-4 pl-6 pr-4 pb-6 rounded-lg">
      <h1 className="title-md">Select your plan</h1>
      <p>You have the option of monthly or yearly billing.</p>
      {plans.map((plan) => (
        <PlanCard
          plan={plan}
          showYearlyPrices={showYearlyPrices}
          selectedPlan={selectedPlan}
          setSelectedPlan={setSelectedPlan}
        />
      ))}

      <div className="flex gap-6 justify-center items-center">
        <p>Monthly</p>
        <input
          type="checkbox"
          name=""
          id=""
          checked={showYearlyPrices}
          onChange={handleChangeShownPrices}
        />
        <p>Yearly</p>
      </div>
    </div>
  );
};

export default PlanSelection;
