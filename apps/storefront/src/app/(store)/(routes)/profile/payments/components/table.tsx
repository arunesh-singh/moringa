'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DataTable } from '@/components/ui/data-table'
import { cn } from '@/lib/utils'
import { ColumnDef } from '@tanstack/react-table'
import { EyeIcon } from 'lucide-react'
import Link from 'next/link'

export type PaymentColumn = {
   id: string
   number: string
   status: string
   payable: string
   orderId: string
   orderNumber: string
   date: string
}

const getStatusColor = (status: string) => {
   switch (status) {
      case 'Paid':
         return 'bg-green-500'
      case 'Processing':
         return 'bg-yellow-500'
      case 'Failed':
      case 'Denied':
         return 'bg-red-500'
      default:
         return 'bg-gray-500'
   }
}

export const columns: ColumnDef<PaymentColumn>[] = [
   {
      accessorKey: 'number',
      header: 'Transaction',
   },
   {
      accessorKey: 'date',
      header: 'Date',
   },
   {
      accessorKey: 'payable',
      header: 'Amount',
   },
   {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
         <Badge className={cn(getStatusColor(row.original.status))}>
            {row.original.status}
         </Badge>
      ),
   },
   {
      accessorKey: 'orderNumber',
      header: 'Order',
      cell: ({ row }) => (
         <Link
            href={`/profile/orders/${row.original.orderId}`}
            className="text-blue-600 hover:underline"
         >
            {row.original.orderNumber}
         </Link>
      ),
   },
   {
      id: 'actions',
      cell: ({ row }) => (
         <Link href={`/profile/payments/${row.original.id}`}>
            <Button size="icon" variant="outline">
               <EyeIcon className="h-4" />
            </Button>
         </Link>
      ),
   },
]

interface PaymentsTableProps {
   data: PaymentColumn[]
}

export const PaymentsTable: React.FC<PaymentsTableProps> = ({ data }) => {
   return <DataTable searchKey="number" columns={columns} data={data} />
}
