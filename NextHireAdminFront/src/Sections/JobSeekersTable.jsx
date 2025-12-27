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
import { fetchAllUsers, deleteUser } from "../Utils/APIServices";
import DeleteUserModal from "../Models/DeleteUserModal";
import ViewUserModal from "../Models/ViewUserModal";

// Inline SVG icons
const SearchIcon = (props) => (
  <svg
    fill="none"
    height="1em"
    viewBox="0 0 24 24"
    width="1em"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="11.5" cy="11.5" r="7.5" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const VerticalDotsIcon = (props) => (
  <svg fill="currentColor" height="1em" viewBox="0 0 24 24" width="1em" {...props}>
    <circle cx="12" cy="5" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="12" cy="19" r="2" />
  </svg>
);

const ALL_COLUMNS = [
  { name: "Name", uid: "Name", sortable: true },
  { name: "Email", uid: "Email", sortable: true },
  { name: "Phone", uid: "PhoneNumber", sortable: true },
  { name: "Location", uid: "Location" },
  { name: "Job Profile", uid: "JobProfile" },
  { name: "Experience (yrs)", uid: "yearOfExp", sortable: true },
  { name: "Resume", uid: "Resume" },
  { name: "Actions", uid: "actions" },
];

const JobSeekersTable = () => {
  const [users, setUsers] = useState([]);
  const [filterValue, setFilterValue] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortDescriptor, setSortDescriptor] = useState({
    column: "Name",
    direction: "ascending",
  });

  const [visibleColumns, setVisibleColumns] = useState(new Set(ALL_COLUMNS.map(c => c.uid)));

  const [selectedUser, setSelectedUser] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Fetch users
  useEffect(() => {
    const getUsers = async () => {
      const usersData = await fetchAllUsers();
      if (usersData && usersData.length > 0) {
        const dataWithId = usersData.map((item, idx) => ({
          ...item,
          id: idx + 1,
        }));
        setUsers(dataWithId);
      }
    };
    getUsers();
  }, []);

  // Delete user handler
  const handleDelete = async () => {
    if (!selectedUser) return;
    await deleteUser(selectedUser.UserId);
    setUsers(prev => prev.filter(u => u.UserId !== selectedUser.UserId));
    setIsDeleteModalOpen(false);
    setSelectedUser(null);
  };

  // Filter users
  const filteredItems = useMemo(() => {
    let filtered = [...users];
    if (filterValue) {
      filtered = filtered.filter(
        u =>
          u.Name.toLowerCase().includes(filterValue.toLowerCase()) ||
          u.Email.toLowerCase().includes(filterValue.toLowerCase())
      );
    }
    return filtered;
  }, [users, filterValue]);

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

  // Render each table cell
const renderCell = useCallback((user, columnKey) => {
  if (columnKey === "actions") {
    return (
      <div className="flex justify-center items-center gap-2">
        <Dropdown>
          <DropdownTrigger>
            <Button isIconOnly radius="full" size="sm" variant="light">
              <VerticalDotsIcon />
            </Button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem
              key="view"
              onPress={() => {
                setSelectedUser(user);
                setIsViewModalOpen(true);
              }}
            >
              View
            </DropdownItem>
            <DropdownItem
              key="delete"
              onPress={() => {
                setSelectedUser(user);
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

  if (columnKey === "yearOfExp") return <div className="text-center">{user[columnKey]}</div>;

  if (columnKey === "Resume") {
    return user.Resume ? (
      <Button
        size="sm"
        variant="flat"
        color="primary"
        onPress={() => window.open(user.Resume, "_blank")}
        className="text-green-600"
      >
        View Resume
      </Button>
    ) : (
      "-"
    );
  }

  return user[columnKey];
}, []);


  const pages = Math.ceil(filteredItems.length / rowsPerPage);

  const headerColumns = useMemo(() => ALL_COLUMNS.filter(col => visibleColumns.has(col.uid)), [visibleColumns]);

  return (
    <>
      <Table
        isCompact
        aria-label="Job Seekers"
        selectionMode="none"
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
        topContent={
          <div className="flex flex-col gap-4 mb-2">
            <div className="flex justify-between items-end gap-2">
              <Input
                placeholder="Search Job Seekers..."
                value={filterValue}
                onValueChange={setFilterValue}
                size="sm"
                startContent={<SearchIcon />}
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
            <TableColumn
              key={col.uid}
              allowsSorting={col.sortable}
              className={col.uid === "yearOfExp" || col.uid === "actions" ? "text-center" : ""}
            >
              {col.name}
            </TableColumn>
          )}
        </TableHeader>

        <TableBody items={sortedItems} emptyContent="No users found">
          {user => (
            <TableRow key={user.id}>
              {columnKey => <TableCell>{renderCell(user, columnKey)}</TableCell>}
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Delete User Modal */}
      <DeleteUserModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        user={selectedUser}
      />

      <ViewUserModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        user={selectedUser}
      />
    </>
  );
};

export default JobSeekersTable;
