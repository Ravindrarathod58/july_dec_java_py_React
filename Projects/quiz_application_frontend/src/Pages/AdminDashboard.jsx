import { useState } from "react";
import AdminDashboardComp from "../Components/AdminDashboardComp";
import AdminSubmissions from "../Components/AdminSubmissions";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="position-relative">
      <header
        style={{ minHeight: "10vh" }}
        className="border border-2 text-center"
      >
        Header
      </header>
      <main className="min-vh-100 border border-2 border-primary d-flex flex-row">
        <aside
          className=" w-25 border border-danger d-flex flex-column align-items-center p-5 gap-4"
          style={{ height: "100vh" }}
        >
          <button
            className="btn text-primary"
            onClick={() => setActiveTab("Dashboard")}
          >
            Dashboard
          </button>
          <button
            className="btn text-primary"
            onClick={() => setActiveTab("Submission")}
          >
            Submissions
          </button>
        </aside>
        <div style={{ height: "100vh" }} className="border w-75 border-warning">
          {activeTab === "Dashboard" && <AdminDashboardComp />}
          {activeTab === "Submission" && <AdminSubmissions />}
        </div>
      </main>
    </div>
  );
}
export default AdminDashboard;
