"use client";

import { useController } from "@/components/molecules/custom-pagination/controller";
import { Props } from "@/components/molecules/custom-pagination/model";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export const CustomPagination = ({
  pagination = {
    page: 1,
    pageSize: 10,
    pageCount: 1,
    total: 1,
  },
}: Props) => {
  const { onChangePage, startItem, endItem, total, indicator, options } =
    useController(pagination);

  return (
    <div className="flex w-full flex-col items-center gap-4 lg:flex-row lg:justify-between">
      <div className="hidden w-full items-center justify-center gap-4 lg:flex lg:justify-start">
        {total > 0 && (
          <p>
            Menampilkan {startItem}-{endItem} dari {total} data
          </p>
        )}
      </div>

      {total > 0 && (
        <div className="flex w-full flex-col-reverse items-center justify-center gap-4 lg:flex-row lg:justify-end">
          <div className="flex w-full items-center justify-between gap-2 lg:hidden">
            <p>
              {startItem}-{endItem} / {total} data
            </p>
            <div className="flex items-center gap-2">
              <p>Ke halaman</p>
              <Select
                value={pagination.page.toString()}
                onValueChange={(value) => {
                  onChangePage(Number(value));
                }}
              >
                <SelectTrigger className="select-input !w-max">
                  <SelectValue placeholder={1} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <p>Ke halaman</p>
            <Select
              value={pagination.page.toString()}
              onValueChange={(value) => {
                onChangePage(Number(value));
              }}
            >
              <SelectTrigger className="select-input !w-max">
                <SelectValue placeholder={1} />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-brand-primary flex w-max items-center justify-center rounded px-2 py-1 text-white shadow-md">
            <Pagination>
              <PaginationContent className="flex items-center gap-1">
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (pagination.page > 1) {
                        onChangePage(1);
                      }
                    }}
                    className={cn(
                      "hover:bg-brand-primary-accent group rounded-full border-none bg-transparent text-white transition-all duration-150 hover:text-white",
                      pagination.page <= 1 &&
                        "pointer-events-none text-gray-200"
                    )}
                  >
                    <ChevronFirst className="group-hover:animate-wiggle-more !size-4" />
                  </PaginationLink>
                </PaginationItem>

                <PaginationItem>
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (pagination.page > 1) {
                        onChangePage(pagination.page - 1);
                      }
                    }}
                    className={cn(
                      "hover:bg-brand-primary-accent group rounded-full border-none bg-transparent text-white transition-all duration-150 hover:text-white",
                      pagination.page <= 1 &&
                        "pointer-events-none text-gray-200"
                    )}
                  >
                    <ChevronLeft className="group-hover:animate-wiggle-more !size-4" />
                  </PaginationLink>
                </PaginationItem>

                <p className="bg-brand-primary-dark w-[80px] rounded px-4 py-1 text-center text-sm font-medium">
                  {indicator}
                </p>

                <PaginationItem>
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (pagination.page < pagination.pageCount) {
                        onChangePage(pagination.page + 1);
                      }
                    }}
                    className={cn(
                      "hover:bg-brand-primary-accent group rounded-full border-none bg-transparent text-white transition-all duration-150 hover:text-white",
                      pagination.page >= pagination.pageCount &&
                        "pointer-events-none text-gray-200"
                    )}
                  >
                    <ChevronRight className="group-hover:animate-wiggle-more !size-4" />
                  </PaginationLink>
                </PaginationItem>

                <PaginationItem>
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (pagination.page < pagination.pageCount) {
                        onChangePage(pagination.pageCount);
                      }
                    }}
                    className={cn(
                      "hover:bg-brand-primary-accent group rounded-full border-none bg-transparent text-white transition-all duration-150 hover:text-white",
                      pagination.page >= pagination.pageCount &&
                        "pointer-events-none text-gray-200"
                    )}
                  >
                    <ChevronLast className="group-hover:animate-wiggle-more !size-4" />
                  </PaginationLink>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      )}
    </div>
  );
};
