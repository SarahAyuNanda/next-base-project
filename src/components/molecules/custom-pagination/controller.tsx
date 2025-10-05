import { KEY } from "@/lib/constants";
import { Pagination } from "@/lib/services";
import { useRouter, useSearchParams } from "next/navigation";

export const useController = (pagination: Pagination) => {
  const { push } = useRouter();
  const searchParams = useSearchParams();
  const startItem = (pagination.page - 1) * pagination.pageSize + 1;
  const endItem = Math.min(
    pagination.page * pagination.pageSize,
    pagination.total
  );
  const total = pagination.total;
  const indicator = `${pagination.page}/${pagination.pageCount}`;
  const options = Array.from({ length: pagination.pageCount }, (_, index) => ({
    label: (index + 1).toString(),
    value: (index + 1).toString(),
  }));

  const onChangePage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(KEY.SEARCH_PARAMS.PAGE, page.toString());
    push(`?${params.toString()}`);
  };

  return {
    startItem,
    endItem,
    total,
    indicator,
    options,
    onChangePage,
  };
};
