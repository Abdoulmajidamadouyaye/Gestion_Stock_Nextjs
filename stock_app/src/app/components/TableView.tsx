export default function TableView({ children }: { children?: React.ReactNode }) {
  return <div className="overflow-auto">{children}</div>;
}
