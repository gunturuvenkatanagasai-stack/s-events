export const calculatorDefaults = {
  gstRatePercent: 18,
  defaultDiscountPercent: 5,
  defaultEmiInterestRate: 10.5, // % per annum
  roomCostPerNight: 3500, // ₹ per executive room
  bridalSuiteCostPerNight: 8000,
  parkingCostPerCar: 50, // ₹ per car valet operational estimate
  photographyBaseCost: 120000,
  djSoundBaseCost: 45000,
  stageDecorBaseCost: 150000,
  returnGiftCostPerGuest: 250,
  
  // Budget allocation percentages (Configurable recommendations)
  budgetAllocations: {
    venue: 25,
    catering: 35,
    decoration: 15,
    photography: 12,
    entertainment: 5,
    roomsAndLogistics: 5,
    contingency: 3
  }
};
