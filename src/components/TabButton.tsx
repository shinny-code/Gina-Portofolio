import "../styling/TabButton.css";

type TabButtonProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

export default function TabButton({ label, isActive, onClick }: TabButtonProps) {
  return (
    <button
      className={`tab-btn ${isActive ? 'tab-btn--active' : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}