import {
  CandidatesListPageSkeleton,
  PageHeaderSkeleton,
} from "@/components/loading-skeletons";

export default function CandidatesLoading() {
  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeaderSkeleton action={false} />
      <CandidatesListPageSkeleton />
    </div>
  );
}
