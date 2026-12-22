import type { ISkeletonProps } from "@/types/ui";

/**
 * Место для данных из кэша до загрузки приложения
 */
const Skeleton = ({ field }: ISkeletonProps) => (
  <span className="skeleton" data-preview={field} suppressHydrationWarning />
);

export default Skeleton;
