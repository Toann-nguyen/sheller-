# Inventory Report - Devextreme Files

## Danh sách files sử dụng Devextreme

### Thư mục: `/containers/inventory-report/`

| File                  | Type     | Import                                                                            |
| --------------------- | -------- | --------------------------------------------------------------------------------- |
| `table-inventory.tsx` | DataGrid | `devextreme-react`, `devextreme-react/cjs/data-grid`, `devextreme/excel_exporter` |

### Thư mục: `/components/inventory-report/`

| File                       | Import                           |
| -------------------------- | -------------------------------- |
| `item-quantity-begin.tsx`  | `devextreme-react/cjs/data-grid` |
| `item-amount-begin.tsx`    | `devextreme-react/cjs/data-grid` |
| `item-quantity-end.tsx`    | `devextreme-react/cjs/data-grid` |
| `item-amount-end.tsx`      | `devextreme-react/cjs/data-grid` |
| `item-import-default.tsx`  | `devextreme-react/cjs/data-grid` |
| `item-import-transfer.tsx` | `devextreme-react/cjs/data-grid` |
| `item-import-rollback.tsx` | `devextreme-react/cjs/data-grid` |
| `item-import-packing.tsx`  | `devextreme-react/cjs/data-grid` |
| `item-import-other.tsx`    | `devextreme-react/cjs/data-grid` |
| `item-import-amount.tsx`   | `devextreme-react/cjs/data-grid` |
| `item-export-quantity.tsx` | `devextreme-react/cjs/data-grid` |
| `item-export-amount.tsx`   | `devextreme-react/cjs/data-grid` |

---

## Chi tiết

### table-inventory.tsx

**Type**: DataGrid

```tsx
import { DataGrid } from 'devextreme-react';
import {
  Column,
  DataGridTypes,
  Grouping,
  LoadPanel,
  Scrolling,
  Summary,
  TotalItem,
} from 'devextreme-react/cjs/data-grid';
import { exportDataGrid } from 'devextreme/excel_exporter';
```

**Components**: DataGrid, Column, LoadPanel, Scrolling, Grouping, Summary, TotalItem

### Item Components (12 files)

**Type**: Cell render cho DataGrid

```tsx
import { DataGridTypes } from 'devextreme-react/cjs/data-grid';
```

**Mô tả**: Các component này dùng `DataGridTypes.ColumnCellTemplateData` để render cells trong DataGrid

---

## Tổng kết

| Thư mục     | Số file      |
| ----------- | ------------ |
| containers/ | 1            |
| components/ | 12           |
| **Tổng**    | **13 files** |
