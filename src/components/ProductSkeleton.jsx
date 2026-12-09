
const ProductSkeleton = () => {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl bg-white shadow-sm">

      {/* Image Skeleton */}
      <div className="h-48 bg-gray-200 sm:h-56"></div>

      {/* Content Skeleton */}
      <div className="space-y-3 p-4">

        <div className="h-3 w-1/3 rounded bg-gray-200"></div>

        <div className="h-5 w-4/5 rounded bg-gray-200"></div>

        <div className="h-4 w-1/2 rounded bg-gray-200"></div>

        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-1/4 rounded bg-gray-200"></div>
          <div className="h-9 w-1/3 rounded-lg bg-gray-200"></div>
        </div>

      </div>
    </div>
  )
}

export default ProductSkeleton
