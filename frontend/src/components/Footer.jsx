export default function Footer() {
  return (
    <footer className="bg-gray-200 text-gray-700 py-4 mt-6 shadow-inner">
      <div className="max-w-4xl mx-auto text-center">
        &copy; {new Date().getFullYear()} Chitara Events. All rights reserved.
      </div>
    </footer>
  );
}
