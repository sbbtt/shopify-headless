/**
 * Supabase 클라이언트 모듈
 * 
 * @example Client Component
 * ```typescript
 * 'use client';
 * import { createClient } from '@/lib/supabase/client';
 * 
 * const supabase = createClient();
 * ```
 * 
 * @example Server Component / Server Action
 * ```typescript
 * import { createClient } from '@/lib/supabase/server';
 * 
 * const supabase = await createClient();
 * ```
 */

// Client Components용
export { createClient as createBrowserClient } from "./client";

// Server Components & Server Actions용
export { createClient as createServerClient } from "./server";
