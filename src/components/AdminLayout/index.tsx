import type { ReactNode } from "react";
import { Header } from "../Header";
import { Sidebar } from "../Sidebar";
import { Content, Layout } from "./styles";

interface AdminLayoutProps {
  children: ReactNode;
  search: string;
  searchLabel: string;
  onSearchChange: (value: string) => void;
}

export function AdminLayout({ children, ...headerProps }: AdminLayoutProps) {
  return (
    <Layout>
      <Header {...headerProps} />
      <Sidebar />
      <Content>{children}</Content>
    </Layout>
  );
}
