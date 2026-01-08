export default function Footer() {
  return (
    <footer className="mt-15 relative z-10 bg-black w-full mask-t-from-50%">
      <hr className="border-black mb-20" /> 
      <p className="text-center pt-6 text-red-500 text-sm font-bold pb-10">
        &copy; {new Date().getFullYear()} Jana Del Rosario. All rights reserved.
      </p>
    </footer>
  );
}