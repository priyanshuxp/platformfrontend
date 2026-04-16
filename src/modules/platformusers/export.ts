import { User, ExportFormat } from "@/modules/platformusers/types/platformuser"
import { format } from "date-fns"

export function exportToCSV(data: User[], columns: string[], filename: string) {
  const headers = columns.map((col) => {
    switch (col) {
      case "name":
        return "Name"
      case "email":
        return "Email"
      case "role_id":
        return "Role ID"
      case "createdAt":
        return "Created At"
      case "updatedAt":
        return "Updated At"
      default:
        return col
    }
  })

  const rows = data.map((user) =>
    columns.map((col) => {
      const value = user[col as keyof User]
      if (col === "createdAt" || col === "updatedAt") {
        return format(new Date(value as string), "yyyy-MM-dd HH:mm:ss")
      }
      return value ?? ""
    })
  )

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row
        .map((cell) =>
          typeof cell === "string" && cell.includes(",")
            ? `"${cell}"`
            : cell
        )
        .join(",")
    ),
  ].join("\n")

  downloadFile(csvContent, `${filename}.csv`, "text/csv")
}

export function exportToExcel(
  data: User[],
  columns: string[],
  filename: string
) {
  // For a simple implementation, we'll create an Excel-compatible XML
  const headers = columns.map((col) => {
    switch (col) {
      case "name":
        return "Name"
      case "email":
        return "Email"
      case "role_id":
        return "Role ID"
      case "createdAt":
        return "Created At"
      case "updatedAt":
        return "Updated At"
      default:
        return col
    }
  })

  const rows = data.map((user) =>
    columns.map((col) => {
      const value = user[col as keyof User]
      if (col === "createdAt" || col === "updatedAt") {
        return format(new Date(value as string), "yyyy-MM-dd HH:mm:ss")
      }
      return value ?? ""
    })
  )

  let excelContent = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Users">
    <Table>
      <Row>
        ${headers.map((h) => `<Cell><Data ss:Type="String">${h}</Data></Cell>`).join("")}
      </Row>
      ${rows
        .map(
          (row) => `
      <Row>
        ${row.map((cell) => `<Cell><Data ss:Type="String">${escapeXml(String(cell))}</Data></Cell>`).join("")}
      </Row>`
        )
        .join("")}
    </Table>
  </Worksheet>
</Workbook>`

  downloadFile(
    excelContent,
    `${filename}.xls`,
    "application/vnd.ms-excel"
  )
}

export function exportToPDF(data: User[], columns: string[], filename: string) {
  // Create a simple HTML table and print to PDF
  const headers = columns.map((col) => {
    switch (col) {
      case "name":
        return "Name"
      case "email":
        return "Email"
      case "role_id":
        return "Role ID"
      case "createdAt":
        return "Created At"
      case "updatedAt":
        return "Updated At"
      default:
        return col
    }
  })

  const rows = data.map((user) =>
    columns.map((col) => {
      const value = user[col as keyof User]
      if (col === "createdAt" || col === "updatedAt") {
        return format(new Date(value as string), "yyyy-MM-dd HH:mm:ss")
      }
      return value ?? ""
    })
  )

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${filename}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { color: #333; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f4f4f4; font-weight: bold; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .footer { margin-top: 20px; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <h1>Users Export</h1>
      <table>
        <thead>
          <tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="footer">
        Generated on ${format(new Date(), "MMMM d, yyyy 'at' HH:mm:ss")}
      </div>
    </body>
    </html>
  `

  const printWindow = window.open("", "_blank")
  if (printWindow) {
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    printWindow.onload = () => {
      printWindow.print()
    }
  }
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

export async function handleExport(
  format: ExportFormat,
  data: User[],
  columns: string[],
  filename: string = "users-export"
) {
  // Add a small delay to show loading state
  await new Promise((resolve) => setTimeout(resolve, 500))

  switch (format) {
    case "csv":
      exportToCSV(data, columns, filename)
      break
    case "excel":
      exportToExcel(data, columns, filename)
      break
    case "pdf":
      exportToPDF(data, columns, filename)
      break
  }
}
