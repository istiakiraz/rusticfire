import React from "react";
import Skeleton from "react-loading-skeleton";

export default function FeatureProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
      {/* image */}
      <Skeleton height={210} />

      {/* image thumbnails */}
      <div className="flex justify-center gap-2 p-3">
        <Skeleton width={96} height={56} />
        <Skeleton width={96} height={56} />
        <Skeleton width={96} height={56} />
      </div>

      {/* text + button */}
      <div className="px-4 pb-5">
        <Skeleton height={20} width="70%" />
        <Skeleton height={16} width="90%" style={{ marginTop: 8 }} />
        <Skeleton height={22} width="40%" style={{ marginTop: 14 }} />

        <div className="mt-4">
          <Skeleton height={38} />
        </div>
      </div>
    </div>
  );
}
