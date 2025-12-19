export function PrimaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-primary text-white font-semibold px-6 py-3 rounded hover:bg-primary-dark transition"
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-secondary text-primary font-semibold px-6 py-3 rounded hover:bg-secondary-dark transition"
    >
      {children}
    </button>
  );
}
