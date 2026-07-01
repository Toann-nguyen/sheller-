# Tab Schedule Appointment Module

## Overview

Module quản lý lịch hẹn và đặt lịch trong dự án bất động sản (Real Estate Project), sử dụng DevExtreme Scheduler để hiển thị và quản lý các cuộc hẹn.

## DevExtreme Components

| Component | Import                        | Purpose                                      |
| --------- | ----------------------------- | -------------------------------------------- |
| Scheduler | `devextreme-react/scheduler`  | Hiển thị lịch với các view: day, week, month |
| SelectBox | `devextreme-react/select-box` | Chọn tháng, năm, view type                   |
| Editing   | `devextreme-react/scheduler`  | Cấu hình chỉnh sửa appointment               |

## File Structure

```
tabs-interact/
├── chats/                     # Module chat
│   ├── chat-container.tsx
│   ├── detail-messages.tsx
│   ├── item-*.tsx            # Các component hiển thị message
├── schedular/                # Module lịch hẹn
│   ├── detail-appointment.tsx
│   ├── list-participants.tsx
│   ├── modal-placing-appointment.tsx
│   ├── modal-placing-schedule-content.tsx
│   ├── tab-detail-appointment.tsx
│   └── tab-participants.tsx
├── tab-call.tsx              # Tab gọi điện
├── tab-note.tsx              # Tab ghi chú
├── tab-policy.tsx            # Tab chính sách
├── tab-schedule-appointment.tsx  # Tab lịch hẹn chính
├── tab-schedule-room.tsx     # Tab phòng họp
├── tabs-interact.tsx         # Component chính
├── data.ts                   # Dữ liệu mẫu cho scheduler
└── TabScheduleAppointment.css
```

## Key Features

### Scheduler Configuration

- **Views**: `['day', 'week', 'month']`
- **Current Date**: Ngày hiện tại
- **Editing**: Enable/disable tạo, sửa, xóa appointment

### Custom Toolbar

- **Today button**: Quay về ngày hiện tại
- **Previous/Next**: Điều hướng tháng trước/sau
- **Month selector**: Chọn tháng cụ thể
- **View switcher**: Chuyển đổi view type

### Data Structure

```typescript
interface Appointment {
  text: string;
  startDate: Date;
  endDate: Date;
  allDay?: boolean;
}
```

## Sub-components

### ModalPlacingAppointment

- Form tạo mới lịch hẹn
- Chọn ngày giờ, tiêu đề, mô tả
- Quản lý participants

### TabScheduleRoom

- Quản lý đặt phòng họp
- Hiển thị các phòng available

### TabParticipants

- Quản lý danh sách người tham gia
- Thêm/xóa participants

## Usage

```tsx
import { TabScheduleAppointment } from './tab-schedule-appointment';

<TabScheduleAppointment />;
```

## Dependencies

- `devextreme-react/scheduler`: Core scheduler component
- `devextreme-react/select-box`: Dropdown selection
- `devextreme-react/button`: Toolbar buttons
