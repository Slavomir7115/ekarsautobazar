import { type SchemaTypeDefinition } from "sanity";
import { vehicleType } from "./vehicle";
import { reviewType } from "./review";
import { handoverType } from "./handover";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [vehicleType, reviewType, handoverType],
};
