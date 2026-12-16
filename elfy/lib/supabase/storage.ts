import { createClient } from "./client";

export const DOCUMENTS_BUCKET = "documents";

/**
 * Uploadt een bestand (zoals een factuur-PDF of bedrijfslogo) naar de private
 * Supabase Storage-bucket 'documents'.
 */
export async function uploadDocumentFile(
  path: string,
  file: Blob | File | ArrayBuffer,
  contentType?: string,
) {
  const supabase = createClient();
  const { data, error } = await supabase.storage
    .from(DOCUMENTS_BUCKET)
    .upload(path, file, {
      contentType,
      upsert: true,
    });

  if (error) {
    throw error;
  }

  return data;
}

/**
 * Maakt een tijdelijke beveiligde downloadlink (signed URL) aan voor een
 * bestand uit de private 'documents'-bucket.
 */
export async function createDocumentSignedUrl(path: string, expiresIn = 300) {
  const supabase = createClient();
  const { data, error } = await supabase.storage
    .from(DOCUMENTS_BUCKET)
    .createSignedUrl(path, expiresIn);

  if (error) {
    throw error;
  }

  return data.signedUrl;
}
