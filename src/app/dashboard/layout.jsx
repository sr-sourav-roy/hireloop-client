import { DashboardSidebar } from "@/componets/dashboard/DashboardSidebar";
import React from "react";

const DashbordLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen gap-8 mt-3">
      <DashboardSidebar></DashboardSidebar>
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default DashbordLayout;
 