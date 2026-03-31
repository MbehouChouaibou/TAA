import { WorkspaceDashboardContent } from "@/components/layout/WorkspaceDashboardContent";
import { RouteReady } from "@/components/layout/RouteReady";

export default function AgentWorkspace() {
  return (
    <>
      <RouteReady />
      <WorkspaceDashboardContent slug="agent" />
    </>
  );
}
