import React from "react";
import { Form, Input, Button } from "@heroui/react";

const AddPayrollModelForm = ({ setIsOpen, handleSubmit }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-white/10"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white rounded-lg shadow-lg w-full max-w-xl max-h-[85vh] overflow-y-auto p-6 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">Create Payroll</h2>

        <Form className="space-y-2" onSubmit={handleSubmit}>
          {/* Row 1: empId */}
          <Input isRequired name="empId" label="Employee ID" />

          {/* Row 2: uan + pfNo */}
          <div className="flex gap-4 w-full">
            {/* <Input
              name="uan"
              label="UAN"
              placeholder="Enter UAN"
              className="w-1/2"
            /> */}
            <Input name="uan" label="UAN" className="w-1/2" />
            <Input name="pfNo" label="PF Number" className="w-1/2" />
          </div>

          {/* Row 3: esiNo + bankName */}
          <div className="flex gap-4 w-full">
            <Input name="esiNo" label="ESI Number" className="w-1/2" />
            <Input name="bankName" label="Bank Name" className="w-1/2" />
          </div>

          {/* Row 4: bankAccountNo */}
          <Input name="bankAccountNo" label="Bank Account Number" />

          {/* Row 5: grossWage + totalWorkingDays + lopDays */}
          <div className="flex gap-4 w-full">
            <Input
              isRequired
              name="grossWage"
              label="Gross Wage"
              className="w-1/3"
            />
            <Input
              disabled
              value="30"
              name="totalWorkingDays"
              label="Total Working Days"
              className="w-1/3"
            />
            <Input
              isRequired
              name="lopDays"
              label="LOP Days"
              className="w-1/3"
            />
          </div>

          {/* Row 6: epf + esiHealthInsurance + tds */}
          <div className="flex gap-4">
            <Input name="epf" label="EPF" className="w-1/3" />
            <Input
              name="esiHealthInsurance"
              label="ESI Health Insurance"
              className="w-1/3"
            />
            <Input name="tds" label="TDS" className="w-1/3" />
          </div>

          {/* Row 7: loanRecovery + payrollMonth */}
          <div className="flex gap-4 w-full">
            <Input
              name="loanRecovery"
              label="Loan Recovery"
              className="w-1/2"
            />
            <Input
              isRequired
              name="payrollMonth"
              label="Payroll Month"
              type="month"
              className="w-1/2"
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end gap-3 pt-4 w-full">
            <Button
              type="button"
              variant="bordered"
              onPress={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" color="primary">
              Submit
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default AddPayrollModelForm;
