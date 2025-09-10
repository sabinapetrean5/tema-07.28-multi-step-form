import { plans } from "./plans";

const Summary = ({ selectedPlan, showYearlyPrices }) => {
  const planData = plans.find((plan) => plan.id === selectedPlan);

  return (
    <div className="bg-white p-6 mx-4 max-w-sm position: absolute top-25 left-4 right-4 pl-6 pr-4 pb-6 rounded-lg">
      <h1 className="title-md">Finishing up</h1>
      <p>Double-check everything looks OK before confirming.</p>
      <div className="bg-blue-50 p-6">
        <div className="flex justify-between border-b border-grey-500 pb-4">
          <p>
            {planData.name} ({showYearlyPrices === true ? "Yearly" : "Monthly"})
          </p>
          <p>
            {showYearlyPrices === true
              ? `$${planData.yearlyPrice}/yr`
              : `$${planData.monthlyPrice}/mo`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
