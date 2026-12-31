import { NotFoundScreen } from "@/components/NotFoundScreen";

/** Addresses that match no page, so without the menu of the signed-in pages. */
export default function NotFound() {
  return <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14"><NotFoundScreen /></main>;
}
