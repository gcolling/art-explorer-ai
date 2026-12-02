import { Outlet } from "react-router";
import Header from "./Header";
import PageContainer from "./PageContainer";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageContainer>
          <Outlet />
        </PageContainer>
      </main>
    </div>
  );
}
