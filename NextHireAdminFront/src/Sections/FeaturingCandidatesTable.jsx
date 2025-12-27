import React, { useEffect, useState, useMemo, useCallback } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Pagination,
} from "@heroui/react";
import {
  fetchAllFeaturingCondidates,
  deleteCandidate,
} from "../Utils/APIServices";
import ViewCandidateModal from "../Models/ViewCandidateModal";
import DeleteCandidateModal from "../Models/DeleteCandidateModal";

const ALL_COLUMNS = [
  { name: "First Name", uid: "first_name", sortable: true },
  { name: "Last Name", uid: "last_name", sortable: true },
  { name: "Email", uid: "email" },
  { name: "Phone", uid: "phone" },
  { name: "Location", uid: "location" },
  { name: "Current Role", uid: "current_role", sortable: true },
  { name: "Experience", uid: "experience", sortable: true },
  { name: "Desired Role", uid: "desired_role" },
  { name: "Resume", uid: "resume_url" },
  { name: "Actions", uid: "actions" },
];

const INITIAL_VISIBLE_COLUMNS = [
  "first_name",
  "last_name",
  "email",
  "current_role",
  "experience",
  "actions",
];

const FeaturingCandidatesTable = () => {
  const [candidates, setCandidates] = useState([]);
  const [filterValue, setFilterValue] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortDescriptor, setSortDescriptor] = useState({
    column: "first_name",
    direction: "ascending",
  });
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState(
    new Set(INITIAL_VISIBLE_COLUMNS)
  );

  // Load candidates
  const loadCandidates = async () => {
    const response = await fetchAllFeaturingCondidates();
    if (response.success) setCandidates(response.data);
  };

  useEffect(() => {
    loadCandidates();
  }, []);

  // Delete candidate handler
  const handleDeleteCandidate = async () => {
    if (!selectedCandidate) return;

    try {
      const response = await deleteCandidate(selectedCandidate.id); // use the id field
      if (response.success) {
        setCandidates((prev) =>
          prev.filter((c) => c.id !== selectedCandidate.id)
        );
        setIsDeleteModalOpen(false);
        setSelectedCandidate(null);
      } else {
        alert("❌ Failed to delete candidate.");
      }
    } catch (error) {
      console.error("Error deleting candidate:", error);
      alert("❌ An error occurred while deleting candidate.");
    }
  };

  // Filter
  const filteredItems = useMemo(() => {
    let filtered = [...candidates];
    if (filterValue) {
      filtered = filtered.filter(
        (c) =>
          c.first_name.toLowerCase().includes(filterValue.toLowerCase()) ||
          c.last_name.toLowerCase().includes(filterValue.toLowerCase()) ||
          c.email.toLowerCase().includes(filterValue.toLowerCase())
      );
    }
    return filtered;
  }, [candidates, filterValue]);

  // Pagination
  const paginatedItems = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, page, rowsPerPage]);

  // Sorting
  const sortedItems = useMemo(() => {
    const items = [...paginatedItems];
    items.sort((a, b) => {
      const first = a[sortDescriptor.column];
      const second = b[sortDescriptor.column];
      let cmp = first < second ? -1 : first > second ? 1 : 0;
      if (sortDescriptor.direction === "descending") cmp = -cmp;
      return cmp;
    });
    return items;
  }, [paginatedItems, sortDescriptor]);

  // Render table cells
const renderCell = useCallback((candidate, columnKey) => {
  const cellValue = candidate[columnKey];

  if (columnKey === "resume_url") {
    return cellValue ? (
      <Button
        size="sm"
        variant="flat"
        color="primary"
        onPress={() => window.open(cellValue, "_blank")}
        className="text-green-600"
      >
        View Resume
      </Button>
    ) : (
      "-"
    );
  }

  if (columnKey === "actions") {
    return (
      <div className="flex justify-end items-center gap-2">
        <Dropdown>
          <DropdownTrigger>
            <Button isIconOnly radius="full" size="sm" variant="light">
              <svg fill="currentColor" height="1em" viewBox="0 0 24 24" width="1em">
                <circle cx="12" cy="5" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="12" cy="19" r="2" />
              </svg>
            </Button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem
              key="view"
              onPress={() => {
                setSelectedCandidate(candidate);
                setIsViewModalOpen(true);
              }}
            >
              View
            </DropdownItem>
            <DropdownItem
              key="delete"
              onPress={() => {
                setSelectedCandidate(candidate);
                setIsDeleteModalOpen(true);
              }}
            >
              Delete
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    );
  }

  return candidate[columnKey];
}, []);


  const pages = Math.ceil(filteredItems.length / rowsPerPage);

  const headerColumns = useMemo(
    () => ALL_COLUMNS.filter((col) => visibleColumns.has(col.uid)),
    [visibleColumns]
  );

  return (
    <>
      <Table
        isCompact
        aria-label="Featuring Candidates"
        selectionMode="none"
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
        topContent={
          <div className="flex flex-col gap-2 mb-2">
            <div className="flex gap-2 justify-between items-center">
              <Input
                placeholder="Search candidates..."
                value={filterValue}
                onValueChange={setFilterValue}
                size="sm"
                isClearable
                onClear={() => setFilterValue("")}
              />
              <Dropdown>
                <DropdownTrigger>
                  <Button size="sm" variant="flat">
                    Columns
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  closeOnSelect={false}
                  selectedKeys={visibleColumns}
                  selectionMode="multiple"
                  onSelectionChange={setVisibleColumns}
                >
                  {ALL_COLUMNS.map((col) => (
                    <DropdownItem key={col.uid}>{col.name}</DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        }
        bottomContent={
          <Pagination showControls page={page} total={pages} onChange={setPage} />
        }
      >
        <TableHeader columns={headerColumns}>
          {(column) => (
            <TableColumn key={column.uid} allowsSorting={column.sortable}>
              {column.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody items={sortedItems} emptyContent="No candidates found">
          {(candidate) => (
            <TableRow key={candidate.id}>
              {(columnKey) => (
                <TableCell>{renderCell(candidate, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* View Candidate Modal */}
      <ViewCandidateModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        candidate={selectedCandidate}
      />

      {/* Delete Candidate Modal */}
      <DeleteCandidateModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteCandidate}
        candidate={selectedCandidate}
      />
    </>
  );
};

export default FeaturingCandidatesTable;
