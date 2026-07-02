import {
  JobsListPageSkeleton,
  PageHeaderSkeleton,
} from "@/components/loading-skeletons";

export default function JobsLoading() {
  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeaderSkeleton />
      <JobsListPageSkeleton />
    </div>
  );
}
