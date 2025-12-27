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
  Chip,
  Pagination,
} from "@heroui/react";
import {
  fetchRegisteredCompanies,
  blacklistCompany,
  unblacklistCompany,
} from "../Utils/APIServices";
import BlacklistConfirmationModal from "../Models/BlacklistConfirmationModal";
import ViewCompanyModal from "../Models/ViewCompanyModal";

const statusColorMap = {
  0: "success", // Active
  1: "danger", // Blacklisted
};

const ALL_COLUMNS = [
  { name: "Company Name", uid: "CompanyName", sortable: true },
  { name: "Location", uid: "CompanyLocation", sortable: true },
  { name: "Poster Name", uid: "PostersName", sortable: true },
  { name: "Poster Email", uid: "PostersContactEmail" },
  { name: "Poster Number", uid: "PostersContactNumber" },
  { name: "Status", uid: "IsBlackListed", sortable: true },
  { name: "Actions", uid: "actions" },
];

const RegisteredCompanyTables = () => {
  const [companies, setCompanies] = useState([]);
  const [filterValue, setFilterValue] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortDescriptor, setSortDescriptor] = useState({
    column: "CompanyName",
    direction: "ascending",
  });

  const [visibleColumns, setVisibleColumns] = useState(
    new Set(ALL_COLUMNS.map(c => c.uid))
  );

  const [selectedCompany, setSelectedCompany] = useState(null);
  const [isBlacklistModalOpen, setIsBlacklistModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const loadCompanies = async () => {
    const response = await fetchRegisteredCompanies();
    if (response.success) {
      const dataWithId = response.data.map((item, idx) => ({
        ...item,
        id: idx + 1,
      }));
      setCompanies(dataWithId);
    }
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  const toggleBlacklist = async () => {
    if (!selectedCompany) return;

    if (selectedCompany.IsBlackListed) {
      await unblacklistCompany(selectedCompany.CompanyName);
    } else {
      await blacklistCompany(selectedCompany.CompanyName);
    }

    setIsBlacklistModalOpen(false);
    setSelectedCompany(null);
    loadCompanies();
  };

  const filteredItems = useMemo(() => {
    let filtered = [...companies];
    if (filterValue) {
      filtered = filtered.filter(
        c =>
          c.CompanyName.toLowerCase().includes(filterValue.toLowerCase()) ||
          c.CompanyLocation.toLowerCase().includes(filterValue.toLowerCase())
      );
    }
    return filtered;
  }, [companies, filterValue]);

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, page, rowsPerPage]);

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

  const renderCell = useCallback((company, columnKey) => {
    const cellValue = company[columnKey];

    if (columnKey === "IsBlackListed") {
      return (
        <Chip color={statusColorMap[cellValue]} size="sm" variant="dot">
          {cellValue === 0 ? "Active" : "Blacklisted"}
        </Chip>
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
                  setSelectedCompany(company);
                  setIsViewModalOpen(true);
                }}
              >
                View
              </DropdownItem>
              <DropdownItem
                key="toggleBlacklist"
                onPress={() => {
                  setSelectedCompany(company);
                  setIsBlacklistModalOpen(true);
                }}
              >
                {company.IsBlackListed ? "Restore" : "Blacklist"}
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      );
    }

    return cellValue;
  }, []);

  const pages = Math.ceil(filteredItems.length / rowsPerPage);

  const headerColumns = useMemo(() => {
    return ALL_COLUMNS.filter(col => visibleColumns.has(col.uid));
  }, [visibleColumns]);

  return (
    <>
      <Table
        isCompact
        aria-label="Registered Companies"
        selectionMode="none"
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
        topContent={
          <div className="flex flex-col gap-4 mb-2">
            <div className="flex justify-between items-end gap-2">
              <Input
                placeholder="Search companies..."
                value={filterValue}
                onValueChange={setFilterValue}
                size="sm"
                isClearable
                onClear={() => setFilterValue("")}
              />
              {/* Columns Dropdown */}
              <Dropdown>
                <DropdownTrigger>
                  <Button size="sm" variant="flat">
                    Columns
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  closeOnSelect={false}
                  selectionMode="multiple"
                  selectedKeys={visibleColumns}
                  onSelectionChange={setVisibleColumns}
                >
                  {ALL_COLUMNS.map(col => (
                    <DropdownItem key={col.uid}>{col.name}</DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        }
        bottomContent={<Pagination showControls page={page} total={pages} onChange={setPage} />}
      >
        <TableHeader columns={headerColumns}>
          {col => (
            <TableColumn key={col.uid} allowsSorting={col.sortable}>
              {col.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody items={sortedItems} emptyContent="No companies found">
          {company => (
            <TableRow key={company.id}>
              {columnKey => <TableCell>{renderCell(company, columnKey)}</TableCell>}
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Blacklist Confirmation Modal */}
      <BlacklistConfirmationModal
        isOpen={isBlacklistModalOpen}
        onClose={() => setIsBlacklistModalOpen(false)}
        companyName={selectedCompany}
        onConfirm={toggleBlacklist}
      />

      {/* View Company Modal */}
      <ViewCompanyModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        company={selectedCompany}
      />
    </>
  );
};

export default RegisteredCompanyTables;
