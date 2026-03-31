import { WorkspaceDashboardContent } from "@/components/layout/WorkspaceDashboardContent";
import { RouteReady } from "@/components/layout/RouteReady";

export default function ChauffeurWorkspace() {
  return (
    <>
      <RouteReady />
      <WorkspaceDashboardContent slug="chauffeur" />
    </>
  );
}
