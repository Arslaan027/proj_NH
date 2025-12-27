import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import logo from "/ene-logo.png";
import stamp from "/redstamp.png";
import sign from "/saifsignatureHR.png";
const LOGO_PATH = logo;
const COMPANY_STAMP = stamp;
const HR_SIGN = sign;

const generatePDF = ({
  payrollData,
  headerNameMapping,
  selectedEmpId,
  selectedMonth,
}) => {
  const companyInfo =
    "Engineering and Environmental Solutions Pvt Ltd\nE-32, CDF Industrial Area, Anoopshahar Road, Chherat, Aligarh - 202122";

  const styles = StyleSheet.create({
    page: {
      backgroundColor: "#fff",
      padding: 20,
      fontSize: 9,
      fontFamily: "Helvetica",
      position: "relative",
    },
    watermarkLogo: {
      position: "absolute",
      top: "30%",
      left: "15%",
      width: 400,
      opacity: 0.05,
    },
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 15,
    },
    logo: {
      width: 80,
      height: "auto",
      marginRight: 15,
    },
    titleBlock: {
      flex: 1,
    },
    companyName: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#11254A",
    },
    companyAddress: {
      fontSize: 10,
      color: "#333",
      marginTop: 4,
      lineHeight: 1.3,
    },
    metaInfo: {
      display: "flex",
      marginTop: 10,
      fontSize: 9,
      border: "1px solid #ccc",
      padding: 6,
      borderRadius: 4,
    },
    section: {
      marginTop: 15,
      border: "1px solid #ccc",
      borderRadius: 6,
      padding: 10,
    },
    sectionTitle: {
      fontSize: 10,
      fontWeight: "bold",
      color: "#11254A",
      marginBottom: 6,
      borderBottom: "1px solid #ccc",
      paddingBottom: 4,
    },
    fieldRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: 5,
      borderBottom: "1px dashed #eee",
    },
    fieldName: {
      fontWeight: "bold",
      color: "#333",
      width: "45%",
    },
    fieldValue: {
      width: "55%",
      textAlign: "right",
      color: "#111",
    },
    footer: {
      marginTop: 25,
      fontSize: 8,
      textAlign: "center",
      color: "#777",
      borderTop: "1px solid #ccc",
      paddingTop: 8,
    },
    earningsDeductionsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    sectionContainer: {
      width: "48%",
    },
    signatureContainer: {
      marginTop: 15,
      paddingTop: 10,
      paddingBottom: 10,
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "center",
      position: "relative",
      marginLeft: 30,
    },
    signatureLabel: {
      fontSize: 10,
      marginTop: 5,
    },
    signatureLine: {
      width: "100%",
      borderTop: "0.5px solid #11254A",
      marginTop: 10,
    },
    stampContainer: {
      position: "absolute",
      bottom: -10,
      left: 5,
      width: 100,
      height: "auto",
      opacity: 0.8,
    },
    signContainer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: 100,
      height: "auto",
      opacity: 1,
    },
    totalEarningsHighlight: {
      marginTop: 15,
      padding: 5,
      border: "0.5px dotted #11254A",
      borderRadius: 6,
      width: "48%",
      textAlign: "right",
      alignSelf: "flex-end",
    },
    totalEarningsLabel: {
      fontSize: 10,
      color: "#11254A",
    },
    totalEarningsValue: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#11254A",
      marginTop: 4,
    },
  });

  const categories = {
    "Employee Information": [
      // "empId",
      "uan",
      "pfNo",
      "esiNo",
      "bankName",
      "bankAccountNo",
    ],
    "Salary Information": [
      "grossWage",
      "basicSalary",
      "hra",
      "conveyanceAllowances",
      "medicalAllowances",
      "otherAllowances",
      "totalEarnings",
      "netSalary",
    ],
    Deductions: [
      "epf",
      "esiHealthInsurance",
      "tds",
      "loanRecovery",
      "totalDeductions",
    ],
    "Leave and Attendance": [
      "totalWorkingDays",
      "paidDays",
      "lopDays",
      "leavesTaken",
    ],
  };

  const getFieldSection = (title, fields) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {fields.map((key) => (
        <View key={key} style={styles.fieldRow}>
          <Text style={styles.fieldName}>{headerNameMapping[key] || key}</Text>
          <Text style={styles.fieldValue}>
            {" "}
            {(() => {
              const value = payrollData[0]?.[key];
              if (value === undefined || value === null) return "-";

              const rsFields = [
                "epf",
                "esiHealthInsurance",
                "tds",
                "loanRecovery",
                "totalDeductions",
                "basicSalary",
                "hra",
                "conveyanceAllowances",
                "medicalAllowances",
                "otherAllowances",
                "totalEarnings",
                "netSalary",
                "grossWage",
              ];

              const dayFields = [
                "totalWorkingDays",
                "paidDays",
                "lopDays",
                "leavesTaken",
              ];

              if (rsFields.includes(key)) {
                return `${value} Rs`;
              } else if (dayFields.includes(key)) {
                return `${value} Days`;
              }

              return value;
            })()}
          </Text>
        </View>
      ))}
    </View>
  );

  const renderPage = () => (
    <Page size="A4" style={styles.page}>
      <Image src={LOGO_PATH} style={styles.watermarkLogo} />
      <View style={styles.headerRow}>
        <Image src={LOGO_PATH} style={styles.logo} />
        <View style={styles.titleBlock}>
          <Text style={styles.companyName}>
            Engineering and Environmental Solutions Pvt Ltd
          </Text>
          <Text style={styles.companyAddress}>
            E-32, CDF Industrial Area, Anoopshahar Road, Chherat, Aligarh -
            202122
          </Text>
        </View>
      </View>
      <View
        style={[
          styles.metaInfo,
          { flexDirection: "row", justifyContent: "space-between" },
        ]}
      >
        <Text>
          Salary Slip for:{" "}
          <Text style={{ fontWeight: "bold" }}>
            {(() => {
              const month = selectedMonth.substring(0, 2);
              const year = "20" + selectedMonth.substring(2, 4);
              const date = new Date(year, month - 1);
              const options = { year: "numeric", month: "long" };
              return date.toLocaleDateString("en-IN", options);
            })()}
          </Text>
        </Text>

        <Text>
          Employee ID:{" "}
          <Text style={{ fontWeight: "bold" }}>{selectedEmpId}</Text>
        </Text>
      </View>

      {getFieldSection(
        "Employee Information",
        categories["Employee Information"]
      )}

      <View style={styles.earningsDeductionsContainer}>
        <View style={styles.sectionContainer}>
          {getFieldSection("Working Days", ["totalWorkingDays", "paidDays"])}
        </View>
        <View style={styles.sectionContainer}>
          {getFieldSection("Leave & LOP", ["lopDays", "leavesTaken"])}
        </View>
      </View>

      <View style={styles.earningsDeductionsContainer}>
        <View style={styles.sectionContainer}>
          {getFieldSection("Deductions", [
            "epf",
            "esiHealthInsurance",
            "tds",
            "loanRecovery",
            "totalDeductions",
          ])}
        </View>
        <View style={styles.sectionContainer}>
          {getFieldSection("Earnings", [
            "basicSalary",
            "hra",
            "conveyanceAllowances",
            "medicalAllowances",
            "otherAllowances",
          ])}
        </View>
      </View>
      <View style={styles.totalEarningsHighlight}>
        <Text style={styles.totalEarningsLabel}>Total Remuneration: </Text>
        <Text style={styles.totalEarningsValue}>
          Rs {payrollData[0]?.netSalary || "0"}.00
        </Text>
      </View>
      <View style={styles.signatureContainer}>
        <Image src={COMPANY_STAMP} style={styles.stampContainer} />
        <Image src={HR_SIGN} style={styles.signContainer} />{" "}
        <View>
          <View style={styles.signatureLine}></View>
          <Text style={styles.signatureLabel}>Employer's Signature</Text>
        </View>
      </View>
      <Text style={styles.footer}>{companyInfo}</Text>
    </Page>
  );
  return (
    <Document>
      {payrollData.length > 1
        ? payrollData.map((_, index) => renderPage())
        : renderPage()}
    </Document>
  );
};

export default generatePDF;
