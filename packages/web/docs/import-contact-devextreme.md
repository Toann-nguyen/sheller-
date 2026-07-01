# Import Contact Report - ChartJS Components

## Tổng quan

Module `/import-contact/` chứa các file báo cáo import contact với nhiều chart sử dụng **react-chartjs-2** (ChartJS).

## Danh sách files

### Thư mục: `/containers/import-contact/`

| File                                    | Library    | Type               | Mô tả                                |
| --------------------------------------- | ---------- | ------------------ | ------------------------------------ |
| `chart/chart-contact-import-filter.tsx` | ✅ ChartJS | Stacked Bar + Line | Chart import contact theo thời gian  |
| `chart/chart-chanel-contact.tsx`        | ✅ ChartJS | Pie                | Chart kênh liên lạc                  |
| `chart/chart-source-contact.tsx`        | ✅ ChartJS | Pie                | Chart nguồn contact                  |
| `chart/chart-marketer-perform.tsx`      | ✅ ChartJS | Pie                | Chart hiệu suất marketer             |
| `chart/chart-import-in-employee.tsx`    | ❌         | -                  | (commented, not used)                |
| `import-contact-table.tsx`              | ❌         | Table              | Bảng hiển thị (div-based)            |
| `header.tsx`                            | ❌         | -                  | Header với filter date, export excel |

---

## Chi tiết từng file

### 1. chart-contact-import-filter.tsx

**Type**: `Chart` (Devextreme)  
**Import**: `devextreme-react/chart`

**Cấu trúc**:

- Header với filter: Employee dropdown + DateTime type dropdown
- Chart loại **Stacked Bar + Line**

**Data Source**: `data.getDataImportContactGroupByDatetime`

**Series**:
| Type | Field | Color | Axis |
|------|-------|-------|------|
| stackedbar | lead_import_count | #C2DBFF | valueAxis1 (left) |
| stackedbar | lead_duplication_count | #FABDA5 | valueAxis1 (left) |
| line | lead_import_time | #03582F | valueAxis2 (right) |

**Template**:

```tsx
<Chart id='chart' dataSource={data.getDataImportContactGroupByDatetime} size={{ height: 240 }}>
  <CommonAxisSettings discreteAxisDivisionMode='crossLabels' />
  <ValueAxis grid={{ visible: true }} name='valueAxis1' position='left' />
  <ValueAxis grid={{ visible: true }} name='valueAxis2' position='right' />
  <Series argumentField='import_date' valueField='lead_import_count' type='stackedbar' axis='valueAxis1' />
  <Series argumentField='import_date' valueField='lead_duplication_count' type='stackedbar' axis='valueAxis1' />
  <Series argumentField='import_date' type='line' valueField='lead_import_time' axis='valueAxis2' />
  <Legend verticalAlignment='bottom' horizontalAlignment='center' />
  <Tooltip enabled={true} location='edge' customizeTooltip={customizeTooltip} />
</Chart>
```

---

### 2. chart-chanel-contact.tsx

**Type**: `PieChart` (Devextreme)  
**Import**: `devextreme-react/pie-chart`

**Data Source**: `data.dataContactChanelPercent`

**Config**:

- Size: height 180
- Palette: `["#ED6E33", "#5B91F4", "#03703C", "#574191"]`
- Label position: `inside`
- Connector: visible, width 0.5
- Legend: outside, columnCount 1

**Template**:

```tsx
<PieChart id='pie' size={{ height: 180 }} palette={palette} dataSource={dataSource} resolveLabelOverlapping='shift'>
  <Series argumentField='channel' valueField='channel_count'>
    <Label position='inside' visible={true} customizeText={customizeText}>
      <Font size={16} />
      <Connector visible={true} width={0.5} />
    </Label>
  </Series>
  <Legend margin={{ top: 50 }} position='outside' columnCount={1} />
</PieChart>
```

---

### 3. chart-source-contact.tsx

**Type**: `PieChart` (Devextreme)  
**Import**: `devextreme-react/pie-chart`

**Data Source**: `data.getMajoritySourceContactOccupyLargest`

**Config**:

- Size: height 180
- Palette: `["#ED6E33", "#574191", "#03703C", "#5B91F4"]`
- Label position: `inside`
- Hover mode: `onlyPoint`

**Template**:

```tsx
<PieChart id='pie' size={{ height: 180 }} palette={palette} dataSource={dataSource}>
  <Series argumentField='source_item' hoverMode='onlyPoint' valueField='source_count'>
    <Label position='inside' visible={true} customizeText={customizeText}>
      <Font size={16} />
      <Connector visible={true} width={0.5} />
    </Label>
  </Series>
  <Legend margin={{ top: 50, left: 50 }} position='outside' columnCount={1} />
</PieChart>
```

---

### 4. chart-marketer-perform.tsx

**Type**: `PieChart` (Devextreme)  
**Import**: `devextreme-react/pie-chart`

**Data Source**: `data.dataMaketerPerformancePercent`

**Config**:

- Size: height 180
- Palette: `["#ED6E33", "#5B91F4", "#03703C", "#574191"]`
- Label position: `inside`

**Template**:

```tsx
<PieChart id='pie' size={{ height: 180 }} palette={palette} dataSource={dataSource}>
  <Series argumentField='marketer_name' valueField='marketer_count'>
    <Label position='inside' visible={true} customizeText={customizeText}>
      <Font size={16} />
      <Connector visible={true} width={0.5} />
    </Label>
  </Series>
  <Legend margin={{ top: 50 }} position='outside' columnCount={1} />
</PieChart>
```

---

### 5. import-contact-table.tsx

**Type**: Table thường (không dùng Devextreme)

**Data Source**: `data.getDataImportContactGroupByDatetime`

**Cấu trúc**:

- Header row với buttons
- Summary row (total)
- Scrollable list với map()

**Columns**:
| Label | Field |
|-------|-------|
| Date | import_date |
| Import Times | lead_import_time |
| Contact Import Quantities | lead_import_count |
| Contact Quantity Duplicate | lead_duplication_count |

---

### 6. header.tsx

**Type**: Header component (không dùng Devextreme)

**Tính năng**:

- DatePickerCustom (start/end filter)
- Export Excel button (ExcelJS + file-saver)
- Title translation

---

## Components được sử dụng

### Devextreme

| Component          | Import từ                    |
| ------------------ | ---------------------------- |
| Chart              | `devextreme-react/chart`     |
| PieChart           | `devextreme-react/pie-chart` |
| Legend             | `devextreme-react/chart`     |
| Series             | `devextreme-react/pie-chart` |
| Label              | `devextreme-react/pie-chart` |
| Font               | `devextreme-react/pie-chart` |
| Connector          | `devextreme-react/pie-chart` |
| ValueAxis          | `devextreme-react/chart`     |
| CommonAxisSettings | `devextreme-react/chart`     |
| Tooltip            | `devextreme-react/chart`     |

### Khác

| Component                         | Import từ        |
| --------------------------------- | ---------------- |
| DropdownSelectEmployeeDetailInfor | `web-container`  |
| DropdownSelectDatetimeType        | `web-container`  |
| DatePickerCustom                  | `web-components` |
| ButtonAdd                         | `web-components` |
| IconBase                          | `web-components` |

---

## Context

Sử dụng `useImportContactReportContext` từ `core-modules`

**Data properties**:

- `getDataImportContactGroupByDatetime`
- `dataContactChanelPercent`
- `getMajoritySourceContactOccupyLargest`
- `dataMaketerPerformancePercent`
- `getChanelContactOccupylargest`
- `getMarketerOccupyLargest`
- `getTotalImportTIme`
- `getTotalContactImport`
- `getTotalContacImportDuplication`
- `filter` (userId, start, end)
- `dateTimeType`
