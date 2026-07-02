import {
  ApprovalsPageSkeleton,
  PageHeaderSkeleton,
} from "@/components/loading-skeletons";

export default function ApprovalsLoading() {
  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeaderSkeleton action={false} />
      <ApprovalsPageSkeleton />
    </div>
  );
}
