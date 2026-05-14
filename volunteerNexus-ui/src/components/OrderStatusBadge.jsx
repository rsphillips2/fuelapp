import React from 'react'

const statusMap = {
  PENDING:    { label: 'Pending',          cls: 'badge badge-pending' },
  PREPARING:  { label: 'Preparing',        cls: 'badge badge-preparing' },
  READY:      { label: 'Ready for Pickup', cls: 'badge badge-ready' },
  COMPLETED:  { label: 'Completed',        cls: 'badge badge-completed' },
}

function OrderStatusBadge({ status }) {
  const { label, cls } = statusMap[status] || { label: status, cls: 'badge' }
  return <span className={cls}>{label}</span>
}

export default OrderStatusBadge
