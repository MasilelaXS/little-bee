// Shared type definitions
export interface FeeItem {
  id: number
  fee_structure_id: number
  item_type: 'enrollment' | 'monthly' | 'uniform' | 'stationery' | 'toiletries' | ''
  item_category: string
  item_name: string
  amount: string
  payment_frequency: string
  discount_percentage: string
  discounted_amount: string | null
  description: string
  sort_order: number
  is_active: number
  created_at: string
  updated_at: string
  institution_id: number
  institution_name: string
}

export interface FeeStructure {
  id: number
  institution_id: number
  title: string
  slug: string
  academic_year: string
  status: string
  banking_account_name: string
  banking_bank: string
  banking_account_number: string
  banking_branch_code: string
  is_active: number
  created_at: string
  updated_at: string
  institution_name: string
}

export interface StationeryItem {
  id: number
  fee_structure_id: number
  item_type: 'stationery'
  item_category: string
  item_name: string
  amount: string
  payment_frequency: string
  discount_percentage: string
  discounted_amount: string | null
  description: string
  sort_order: number
  is_active: number
  created_at: string
  updated_at: string
  institution_id: number
  institution_name: string
}
