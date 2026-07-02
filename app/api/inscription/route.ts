import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

const TYPES_VALIDES = ["Conducteur", "Propriétaire (Hôte)"];

function champ(body: Record<string, unknown>, key: string): string | null {
  const v = body[key];
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

/**
 * Enregistre une inscription (conducteur ou propriétaire) dans la base
 * Supabase du client. L'envoi d'email (FormSubmit) reste géré côté
 * navigateur — cette route ne fait que la persistance.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON invalide" }, { status: 400 });
  }

  const nom = champ(body, "nom");
  const email = champ(body, "email");
  const type = champ(body, "type_utilisateur");

  if (!nom || !email || !type || !TYPES_VALIDES.includes(type)) {
    return NextResponse.json(
      { ok: false, error: "Champs requis manquants ou invalides" },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    // Credentials Supabase pas encore fournis par le client :
    // on ne bloque pas le formulaire, l'email part quand même.
    console.warn("[inscription] Supabase non configuré — soumission non persistée");
    return NextResponse.json({ ok: true, saved: false });
  }

  const { error } = await supabase.from("inscriptions").insert({
    type_utilisateur: type,
    nom,
    email,
    telephone: champ(body, "telephone"),
    code_postal: champ(body, "code_postal"),
    adresse: champ(body, "adresse"),
    info_borne: champ(body, "info_borne"),
  });

  if (error) {
    console.error("[inscription] Erreur insertion Supabase:", error.message);
    return NextResponse.json({ ok: false, saved: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true, saved: true });
}
