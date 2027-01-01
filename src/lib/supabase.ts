import type { SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/**
 * Client Supabase chargé à la première utilisation.
 *
 * La librairie pèse une part importante du bundle : un import dynamique la
 * sort du chemin critique. Les pages publiques s'affichent donc tout de suite
 * avec les données de secours, puis se mettent à jour quand le client est prêt.
 */
let clientPromise: Promise<SupabaseClient> | null = null;

export function getSupabase(): Promise<SupabaseClient> {
    if (!clientPromise) {
        clientPromise = (async () => {
            if (!url || !key) {
                throw new Error('Configuration Supabase manquante')
            }

            const { createClient } = await import("@supabase/supabase-js");
            return createClient(url, key)
        })().catch((error: unknown) => {
            // On oublie la tentative ratée pour qu'un prochain appel réessaie.
            clientPromise = null
            throw error
        })
    }

    return clientPromise
}
