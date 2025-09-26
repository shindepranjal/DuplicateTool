export default function Button({ children, className = '', ...props }) {
  return (
    <button {...props} className={'px-6 py-3 rounded-lg font-medium shadow-sm transition transform hover:-translate-y-0.5 ' + className}>
      {children}
    </button>
  );
}