// components/common/Table.tsx
"use client";
import { useTheme } from "next-themes";
import React, { useState, useMemo, useEffect, useRef } from "react";

export type Column<T = unknown> = {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
};

type SortConfig = {
  key: string;
  direction: "asc" | "desc";
};

type TableProps<T> = {
  data: T[];
  columns: Column<T>[];
  itemsPerPage?: number;
  className?: string;
};

const Table = <T,>({ data, columns, itemsPerPage = 5, className = "" }: TableProps<T>) => {
  const { theme } = useTheme();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const isFirstRender = useRef(true);

  // Use useMemo for sorted data to avoid unnecessary re-renders and effects
  const filteredData = useMemo(() => {
    const sortedData = [...data];

    if (sortConfig !== null) {
      sortedData.sort((a, b) => {
        const aObj = a as unknown as Record<string, unknown>;
        const bObj = b as unknown as Record<string, unknown>;

        const aValue = aObj[sortConfig.key];
        const bValue = bObj[sortConfig.key];

        if (typeof aValue === "string" && typeof bValue === "string") {
          return sortConfig.direction === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        if (Number(aValue) < Number(bValue)) return sortConfig.direction === "asc" ? -1 : 1;
        if (Number(aValue) > Number(bValue)) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortedData;
  }, [data, sortConfig]);

  // Reset page when data or sort changes, but avoid synchronous setState warning
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => setCurrentPage(1), 0);
    return () => clearTimeout(timer);
  }, [data, sortConfig]);

  const requestSort = (key: string) => {
    const isCurrentKey = sortConfig?.key === key;
    const direction = isCurrentKey && sortConfig?.direction === "asc" ? "desc" : "asc";
    setSortConfig({ key, direction });
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const themeClasses = {
    light: {
      container: "bg-white",
      header: "bg-primary-light text-black",
      row: "bg-white hover:bg-lightest-gray",
      border: "border-light-gray",
      text: "text-black",
      pagination: "text-custom-gray",
      paginationButton: "bg-primary hover:bg-primary-dark text-black",
      paginationDisabled: "bg-light-gray cursor-not-allowed",
      paginationActive: "bg-primary text-black",
      paginationInactive: "bg-light-gray hover:bg-primary-light",
    },
    dark: {
      container: "bg-deep-dark",
      header: "bg-deep-dark text-primary",
      row: "bg-deep-dark hover:bg-light-dark",
      border: "border-light-dark",
      text: "text-light-gray",
      pagination: "text-light-gray",
      paginationButton: "bg-primary hover:bg-primary-dark text-black",
      paginationDisabled: "bg-light-dark cursor-not-allowed",
      paginationActive: "bg-primary text-black",
      paginationInactive: "bg-light-dark hover:bg-primary-light",
    },
  };

  const currentTheme = themeClasses[theme === "dark" ? "dark" : "light"];

  return (
    <div className={`rounded-lg overflow-hidden shadow-lg ${currentTheme.container} ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-6 py-3 text-left text-sm font-medium ${currentTheme.header} ${
                    column.sortable ? "cursor-pointer hover:opacity-90" : ""
                  } ${currentTheme.border} border-b`}
                  onClick={() => column.sortable && requestSort(column.key)}
                >
                  <div className="flex items-center">
                    {column.header}
                    {column.sortable && sortConfig?.key === column.key && (
                      <span className="ml-2">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((item, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`${currentTheme.row} ${currentTheme.border} border-b`}
                >
                  {columns.map((column) => (
                    <td
                      key={`${rowIndex}-${column.key}`}
                      className={`px-6 py-4 whitespace-nowrap text-sm ${currentTheme.text}`}
                    >
                      {column.render
                        ? column.render(item)
                        : ((item as unknown as Record<string, unknown>)[
                            column.key
                          ] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className={`px-6 py-4 text-center text-sm ${currentTheme.text}`}
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div
        className={`px-6 py-4 flex flex-col sm:flex-row items-center justify-between ${currentTheme.pagination}`}
      >
        <div className="text-sm mb-4 sm:mb-0">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)}
          of {filteredData.length} entries
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded text-sm font-medium transition ${
              currentPage === 1
                ? `${currentTheme.paginationDisabled} text-gray-500`
                : `${currentTheme.paginationButton}`
            }`}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded text-sm font-medium min-w-[36px] transition ${
                currentPage === page
                  ? `${currentTheme.paginationActive} font-bold`
                  : `${currentTheme.paginationInactive} hover:opacity-90`
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded text-sm font-medium transition ${
              currentPage === totalPages
                ? `${currentTheme.paginationDisabled} text-gray-500`
                : `${currentTheme.paginationButton}`
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;
