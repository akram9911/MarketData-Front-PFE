export enum ClaimCategory {
  Operation = 1,
  Area,
  Project
}



export const ClaimCategoryMap = new Map<number , string>([
  [ClaimCategory.Area , "Claim Areas"],
  [ClaimCategory.Operation , "Claim Operations"],
  [ClaimCategory.Project , "Claim Projects"],
])
