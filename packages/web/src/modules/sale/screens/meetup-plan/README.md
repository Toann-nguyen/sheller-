# Meetup Plan Module

## Overview

Module quản lý lịch hẹn và kế hoạch gặp mặt khách hàng (Meetup Plan), sử dụng DevExtreme Scheduler để hiển thị và quản lý các cuộc hẹn.

## DevExtreme Components

| Component  | Import                        | Purpose                                      |
| ---------- | ----------------------------- | -------------------------------------------- |
| Scheduler  | `devextreme-react/scheduler`  | Hiển thị lịch với các view: month, week, day |
| Tooltip    | `devextreme-react/tooltip`    | Hiển thị tooltip khi click vào appointment   |
| DataSource | `devextreme/data/data_source` | Quản lý dữ liệu appointment                  |
| Query      | `devextreme/data/query`       | Query và filter dữ liệu                      |

## File Structure

```
meetup-plan/
├── agenda/                    # Component hiển thị danh sách lịch hẹn trong ngày
│   ├── agenda.tsx
│   ├── agenda-list-item.tsx
│   ├── agenda.scss
│   └── agenda-list-item.scss
├── calendar-list/             # Component hiển thị danh sách calendar/users
│   ├── calendar-list.tsx
│   └── calendar-list.scss
├── left-side-panel/           # Panel bên trái
│   ├── left-side-panel.tsx
│   └── left-side-panel.scss
├── right-side-panel/           # Panel bên phải
│   ├── right-side-panel.tsx
│   └── right-side-panel.scss
├── scheduler-tooltip/         # Component tooltip cho scheduler
│   ├── scheduler-tooltip.tsx
│   └── scheduler-tooltip.scss
├── dx-template-gallery-data.ts # Template data cho dx
├── media-query.tsx            # Media query settings
├── planning-scheduler.scss    # Styles cho scheduler
├── types.tsx                  # TypeScript types
├── use-scheduler-logic.ts     # Logic xử lý scheduler
└── utils.ts                   # Utility functions
```

## Key Features

### Scheduler Configuration

- **Views**: month, week, day, agenda
- **Current Date**: Quản lý ngày hiện tại của scheduler
- **Resources**: Hiển thị danh sách users với màu sắc riêng biệt
- **Appointment**: Text, startDate, endDate, description, calendarId

### Data Flow

1. Fetch dữ liệu từ API `ContactAPI.getMeetupPlan()`
2. Transform dữ liệu sang format DevExtreme appointment
3. Tạo DataSource từ mảng dữ liệu
4. Render Scheduler với DataSource

### User Interactions

- **Click appointment**: Mở tooltip hoặc side panel
- **Click cell**: Chọn ngày, hiển thị các appointment trong ngày
- **View change**: Chuyển đổi giữa các view (month/week/day)
- **Create appointment**: Hiển thị form tạo mới
- **Edit/Delete appointment**: Quản lý appointment qua popup

## Types

```typescript
interface Appointment {
  id: string;
  text: string;
  startDate: Date;
  endDate: Date;
  description: string;
  calendarId: string;
  status?: string;
  priority?: string;
  owner?: string;
}

interface User {
  id: string;
  name: string;
  color: string;
  checkboxColor: string;
}
```

## API

- `ContactAPI.getMeetupPlan()`: Lấy danh sách kế hoạch gặp mặt
