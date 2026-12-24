import { useData } from "./complaint.service";
export function useDashboard() {
  return useData("dashboard");
}
