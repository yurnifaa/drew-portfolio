export default function Footer() {
  return (
    <footer className="mt-15 relative z-10 bg-zinc-50 dark:bg-black w-full mask-t-from-50%">
      <hr className="border-zinc-50 dark:border-black mb-20" />
      <p className="text-center pt-6 text-black dark:text-red-500 text-sm font-bold pb-10">
        &copy; {new Date().getFullYear()} Jana Del Rosario. All rights reserved.
      </p>
    </footer>
  );
}