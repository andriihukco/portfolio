// Mock Supabase client for development
// TODO: Install @supabase/supabase-js with: npm install @supabase/supabase-js
// Then uncomment the real implementation below

interface MockTable {
  select: (columns?: string) => any
  insert: (data: Record<string, unknown>) => Promise<{ error: null }>
  update: (data: Record<string, unknown>) => any
  delete: () => any
}

const createMockClient = () => ({
  from: (_table: string): MockTable => ({
    select: (_columns?: string) => ({
      eq: (_column: string, _value: unknown) => ({
        order: (_column: string, _options?: { ascending: boolean }) => Promise.resolve({ data: [], error: null }),
        single: () => Promise.resolve({ data: null, error: null }),
        then: (onfulfilled: (value: { error: null }) => unknown) => Promise.resolve({ error: null }).then(onfulfilled)
      }),
      order: (_column: string, _options?: { ascending: boolean }) => Promise.resolve({ data: [], error: null })
    }),
    insert: (_data: Record<string, unknown>) => Promise.resolve({ error: null }),
    update: (_data: Record<string, unknown>) => ({
      eq: (_column: string, _value: unknown) => ({
        then: (onfulfilled: (value: { error: null }) => unknown) => Promise.resolve({ error: null }).then(onfulfilled)
      })
    }),
    delete: () => ({
      eq: (_column: string, _value: unknown) => Promise.resolve({ error: null })
    })
  })
})

export const supabase = createMockClient()

export type Database = {
  public: {
    Tables: {
      case_studies: {
        Row: {
          id: string
          title: string
          slug: string
          type: string
          summary: string
          accent: string
          metrics: string[]
          hook: string
          problem: string
          exploration: string
          solution: string
          results: string[]
          published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          type: string
          summary: string
          accent: string
          metrics: string[]
          hook: string
          problem: string
          exploration: string
          solution: string
          results: string[]
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          type?: string
          summary?: string
          accent?: string
          metrics?: string[]
          hook?: string
          problem?: string
          exploration?: string
          solution?: string
          results?: string[]
          published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
