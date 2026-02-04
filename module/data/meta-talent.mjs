/**
 * Data model for Meta-Talent items (+Weird expansion)
 * Supernatural abilities granted to Meta-Talented individuals
 */
export class MetaTalentDataModel extends foundry.abstract.TypeDataModel {

  static defineSchema() {
    const fields = foundry.data.fields;

    return {
      description: new fields.HTMLField({ initial: "" }),

      // Type of Meta-Talent
      talentType: new fields.StringField({
        initial: "whisperer",
        choices: ["whisperer", "channeler", "custom"]
      }),

      // For custom talents
      customType: new fields.StringField({ initial: "" }),

      // Specific ability within the talent type
      ability: new fields.StringField({ initial: "" }),

      // Is this the signature augment (free at character creation)
      isSignature: new fields.BooleanField({ initial: false }),

      // Has special resistance been used this run?
      specialResistanceUsed: new fields.BooleanField({ initial: false }),

      // Is the character currently drained from pushing this talent?
      drained: new fields.BooleanField({ initial: false }),

      // Source of the talent (innate, ESO symbiote, Juice, etc.)
      source: new fields.StringField({
        initial: "innate",
        choices: ["innate", "eso", "abbe", "juice", "artifact", "other"]
      }),

      // Notes about activation requirements or limitations
      activationNotes: new fields.StringField({ initial: "" })
    };
  }

  /** Computed: display name for talent type */
  get talentTypeName() {
    const names = {
      whisperer: "Whisperer",
      channeler: "Channeler",
      custom: this.customType || "Custom"
    };
    return names[this.talentType] ?? "Unknown";
  }

  /** Computed: can use special resistance */
  get canUseSpecialResistance() {
    return !this.specialResistanceUsed;
  }
}
