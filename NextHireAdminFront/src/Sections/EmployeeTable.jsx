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
  useEmployees,
  PlusIcon,
  VerticalDotsIcon,
  SearchIcon,
  capitalize,
} from "../Utils/EmployeeTableUtilities";
import AddEmployeeModal from "../Models/AddEmployeeModal";
import EditEmployeeModal from "../Models/EditEmployeeModel";
import EmployeeDeleteConfirmationModal from "../Models/EmployeeDeleteConfirmationModal";
import nodata from "../Media/nodata.svg";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import ViewJobModal from "../Models/ViewJobModal";
import { toggleJobIsActive } from "../Utils/APIServices";
import ViewApplicantsModal from "../Models/ViewApplicantsModal";

const columns = [
  { name: "JOB ID", uid: "jobId", sortable: true },
  { name: "TITLE", uid: "title", sortable: true },
  { name: "LOCATION", uid: "location" },
  { name: "PAY RATE", uid: "payRate" },
  { name: "TYPE", uid: "jobType" },
  { name: "WORK MODE", uid: "workMode" },
  { name: "COMPANY", uid: "companyName" },
  { name: "POSTER NAME", uid: "posterName" },
  { name: "POSTER EMAIL", uid: "posterContactEmail" },
  { name: "STATUS", uid: "isActive", sortable: true },
  { name: "ACTIONS", uid: "actions" },
];

const statusColorMap = {
  1: "success",
  0: "danger",
};

const INITIAL_VISIBLE_COLUMNS = [
  "jobId",
  "title",
  "location",
  "payRate",
  "jobType",
  "companyName",
  "isActive",
  "actions",
];

export default function EmployeeTable() {
  const employeesFromHook = useEmployees(); // fetch jobs from hook

  // Local state to allow updates
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    setJobs(employeesFromHook);
  }, [employeesFromHook]);

  const [filterValue, setFilterValue] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState(new Set([]));
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [isApplicantsModalOpen, setIsApplicantsModalOpen] = useState(false);
  const [selectedJobForApplicants, setSelectedJobForApplicants] = useState(null);
  const [visibleColumns, setVisibleColumns] = useState(
    new Set(INITIAL_VISIBLE_COLUMNS)
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const pages = Math.ceil(jobs.length / rowsPerPage);
  const hasSearchFilter = Boolean(filterValue);

  const headerColumns = useMemo(() => {
    if (visibleColumns === "all") return columns;
    return columns.filter((col) => Array.from(visibleColumns).includes(col.uid));
  }, [visibleColumns]);

  const filteredItems = useMemo(() => {
    let filtered = [...jobs];
    if (hasSearchFilter) {
      filtered = filtered.filter((job) =>
        job.title.toLowerCase().includes(filterValue.toLowerCase())
      );
    }
    return filtered;
  }, [jobs, filterValue]);

  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, page, rowsPerPage]);

  const renderCell = useCallback(
    (job, columnKey) => {
      switch (columnKey) {
        case "isActive":
          return (
            <Chip color={statusColorMap[job.isActive]} size="sm" variant="dot">
              {job.isActive ? "Active" : "Inactive"}
            </Chip>
          );
        case "actions":
          return (
            <Dropdown className="relative">
              <DropdownTrigger>
                <Button isIconOnly size="sm" className="bg-white text-black/40">
                  <VerticalDotsIcon />
                </Button>
              </DropdownTrigger>
              <DropdownMenu>
                <DropdownItem
                  key="view"
                  onPress={() => {
                    setSelectedJob(job);
                    setIsViewModalOpen(true);
                  }}
                >
                  View
                </DropdownItem>

                <DropdownItem
                  key="delete"
                  onPress={() => {
                    setSelectedJobId(job.jobId);
                    setIsDeleteModalOpen(true);
                  }}
                >
                  Delete
                </DropdownItem>

                <DropdownItem
                  key="activate"
                  onPress={async () => {
                    try {
                      const response = await toggleJobIsActive(job.jobId, job.isActive);
                      if (response.success) {
                        setJobs((prevJobs) =>
                          prevJobs.map((j) =>
                            j.jobId === job.jobId ? { ...j, isActive: j.isActive ? 0 : 1 } : j
                          )
                        );
                      } else {
                        alert("❌ Failed to toggle job status.");
                      }
                    } catch (err) {
                      console.error(err);
                      alert("❌ An error occurred.");
                    }
                  }}
                >
                  {job.isActive ? "Deactivate" : "Activate"}
                </DropdownItem>
                <DropdownItem
                  key="applicants"
                  onPress={() => {
                    setSelectedJobForApplicants(job.jobId);
                    setIsApplicantsModalOpen(true);
                  }}
                >
                  Applicants
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          );
        default:
          return job[columnKey];
      }
    },
    []
  );

  const onRowsPerPageChange = useCallback((e) => {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  }, []);

  const topContent = useMemo(
    () => (
      <div className="flex flex-col gap-4 mt-5">
        <div className="flex justify-between gap-3 items-end">
          <Input
            isClearable
            placeholder="Search by title..."
            size="sm"
            startContent={<SearchIcon />}
            value={filterValue}
            onClear={() => setFilterValue("")}
            onValueChange={setFilterValue}
          />
          <div className="flex gap-2">
            <Dropdown>
              <DropdownTrigger>
                <Button
                  size="sm"
                  variant="flat"
                  endContent={<ChevronDown size={16} />}
                >
                  Columns
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                closeOnSelect={false}
                selectedKeys={visibleColumns}
                selectionMode="multiple"
                onSelectionChange={setVisibleColumns}
              >
                {columns.map((col) => (
                  <DropdownItem key={col.uid}>{capitalize(col.name)}</DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
            <Button
              className="bg-primary text-background"
              endContent={<PlusIcon />}
              size="sm"
              onPress={() => setIsModalOpen(true)}
            >
              Add Job
            </Button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span>Total {jobs.length} jobs</span>
          <label className="flex items-center gap-1">
            Rows per page:
            <select value={rowsPerPage} onChange={onRowsPerPageChange}>
              {[5, 10, 15].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    ),
    [jobs.length, filterValue, rowsPerPage, visibleColumns]
  );

  const bottomContent = useMemo(
    () => <Pagination page={page} total={pages} onChange={setPage} showControls />,
    [page, pages]
  );

  return (
    <>
      <AddEmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      <EditEmployeeModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        empId={selectedId}
      />
      <ViewJobModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        job={selectedJob}
      />
      <ViewApplicantsModal
        isOpen={isApplicantsModalOpen}
        onClose={() => setIsApplicantsModalOpen(false)}
        jobId={selectedJobForApplicants}
      />


      {isDeleteModalOpen && (
        <EmployeeDeleteConfirmationModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          empId={selectedJobId}
        />
      )}

      <Table
        isCompact
        removeWrapper
        topContent={topContent}
        bottomContent={bottomContent}
        items={items}
        selectedKeys={selectedKeys}
        selectionMode="multiple"
        onSelectionChange={setSelectedKeys}
      >
        <TableHeader columns={headerColumns}>
          {(column) => (
            <TableColumn key={column.uid} allowsSorting={column.sortable}>
              {column.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody
          items={items}
          emptyContent={
            <div className="flex flex-col items-center justify-center h-64">
              <img src={nodata} alt="No data" className="h-48 opacity-30" />
              <p>No job requests found.</p>
            </div>
          }
        >
          {(job) => (
            <TableRow key={job.id}>
              {(columnKey) => <TableCell>{renderCell(job, columnKey)}</TableCell>}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </>
  );
}
