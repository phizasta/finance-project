export interface StoredDocument {
  id: string
  name: string
  text: string
  uploadedAt: string
}

// Module-level store — persists within the dev server process.
// Use a database (e.g. Supabase, Redis) for production deployments.
export const documentStore = new Map<string, StoredDocument>()
