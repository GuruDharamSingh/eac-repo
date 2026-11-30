// Fields lens marks for the offer templates (Plan 1, round 1, 2026-11-28). Pure; no React.
//
// A mark is  data-field="record:piece:<thread id>:<field>"  (the lens's record form: the field belongs to the piece,
// not to the page, and the lens says so on screen). It is drawn only when the host put `data.edit.piece` on the data,
// which the server does only for an owner or guide of the org (apps/arts-collective/src/lib/offer-fields.ts), and only
// on the element that draws THAT piece. Everyone else gets {} and so no attribute.

import type { TemplateData } from "./types";

export type PieceField = "title" | "standfirst" | "venue" | "when" | "price";
export type FieldMark = { "data-field"?: string };

/** The mark for one field of the piece with content key `key` (`thread:<id>`), or {} when this viewer may not edit it. */
export function pieceMark(data: Pick<TemplateData, "edit">, key: string | null | undefined, field: PieceField): FieldMark {
  const id = data.edit?.piece;
  if (!id || key !== `thread:${id}`) return {};
  return { "data-field": `record:piece:${id}:${field}` };
}
