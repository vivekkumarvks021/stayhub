import Navbar from "@/components/layout/navbar";

export default function PublicLayout({ children }) {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      {children}
    </div>
  );
}
