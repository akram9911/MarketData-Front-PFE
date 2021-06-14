export enum RequestStatus {
  Open = 1,
  Submitted,
  InProgress,
  Resolved,
  Closed,
  Rejected,
}

export const RequestStatusMap = new Map<number, string>([
  [RequestStatus.Submitted, "Submitted"],
  [RequestStatus.InProgress, "In Progress"],
  [RequestStatus.Resolved, "Resolved"],
  [RequestStatus.Closed, "Closed"],
  [RequestStatus.Rejected, "Rejected"],
  [RequestStatus.Open, "Open"],
]);
