export interface ExportOptions {
  format: 'csv' | 'excel' | 'pdf';
  fileName?: string;
  selectedColumns?: string[];
}

export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string = 'export.csv',
  selectedColumns?: string[]
): void {
  if (data.length === 0) return;

  const headers = selectedColumns && selectedColumns.length > 0 
    ? selectedColumns 
    : Object.keys(data[0]);
  
  const csvContent = [
    headers.join(','),
    ...data.map(row =>
      headers
        .map(header => {
          const value = row[header];
          if (value === null || value === undefined) return '';
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        })
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, filename);
}

export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  filename: string = 'export.xlsx',
  selectedColumns?: string[]
): void {
  if (data.length === 0) return;

  const headers = selectedColumns && selectedColumns.length > 0 
    ? selectedColumns 
    : Object.keys(data[0]);

  // Simple Excel format (XLSX is complex, using HTML table format for simplicity)
  const htmlContent = `
    <table border="1">
      <tr>${headers.map(h => `<th>${escapeHtml(String(h))}</th>`).join('')}</tr>
      ${data.map(row => 
        `<tr>${headers.map(h => `<td>${escapeHtml(String(row[h] ?? ''))}</td>`).join('')}</tr>`
      ).join('')}
    </table>
  `;

  const blob = new Blob([htmlContent], { type: 'application/vnd.ms-excel' });
  downloadBlob(blob, filename);
}

export function exportToPDF<T extends Record<string, any>>(
  data: T[],
  filename: string = 'export.pdf',
  selectedColumns?: string[]
): void {
  if (data.length === 0) return;

  const headers = selectedColumns && selectedColumns.length > 0 
    ? selectedColumns 
    : Object.keys(data[0]);

  // Create a simple PDF-like document
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          h1 { font-size: 24px; margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; font-weight: bold; }
          tr:nth-child(even) { background-color: #f9f9f9; }
        </style>
      </head>
      <body>
        <h1>Data Export Report</h1>
        <p>Generated on: ${new Date().toLocaleString()}</p>
        <p>Total Records: ${data.length}</p>
        <table>
          <thead>
            <tr>${headers.map(h => `<th>${escapeHtml(String(h))}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${data.map(row => 
              `<tr>${headers.map(h => `<td>${escapeHtml(String(row[h] ?? ''))}</td>`).join('')}</tr>`
            ).join('')}
          </tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob([htmlContent], { type: 'application/pdf' });
  downloadBlob(blob, filename);
}

export function downloadBlob(blob: Blob, filename: string): void {
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, char => map[char]);
}
