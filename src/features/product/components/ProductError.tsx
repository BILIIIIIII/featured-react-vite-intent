export function ProductError({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center  rounded-lg">
      <h2 className="mt-2">Oops! {message}.</h2>
      <p className="mt-2 text-slate-400">
        Something went wrong, please try again later.
      </p>
    </div>
  );
}
