import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-16">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Welcome to Transaction Finder
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            This project calls an external api, processes the received data, showing information
            about it and offers the possibility to send the processed data to verification.
          </p>
          <p className="mt-3 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            See this in action going to{" "}
            <Link
              href="/transactions"
              className="font-medium text-zinc-950 underline-offset-4 hover:underline dark:text-zinc-50"
            >
              /transactions
            </Link>{" "}
            or in the top menu.
          </p>
        </div>
      </main>
    </div>
  );
}
