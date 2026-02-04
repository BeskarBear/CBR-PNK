/**
 * Data model for Augmentation items
 * Cybernetics, biotech, nanotech, and meta-human heritage (+Weird)
 */
export class AugmentationDataModel extends foundry.abstract.TypeDataModel {

  static defineSchema() {
    const fields = foundry.data.fields;

    return {
      description: new fields.HTMLField({ initial: "" }),

      // Model/brand name (e.g., "Ashide™ Racing Legs")
      model: new fields.StringField({ initial: "" }),

      // Primary feature description
      feature: new fields.StringField({ initial: "" }),

      // Grade: low, mid, high
      grade: new fields.StringField({
        initial: "mid",
        choices: ["low", "mid", "high"]
      }),

      // Glitched status (from drawbacks or overload)
      glitched: new fields.BooleanField({ initial: false }),

      // Has special resistance been used this run?
      specialResistanceUsed: new fields.BooleanField({ initial: false }),

      // Is this the signature augmentation?
      isSignature: new fields.BooleanField({ initial: false }),

      // Type of augmentation (expanded for +Weird heritage support)
      type: new fields.StringField({
        initial: "cybernetic",
        choices: ["cybernetic", "biotech", "nanotech", "heritage", "meld", "other"]
      }),

      // Location on body (optional, for flavor)
      location: new fields.StringField({ initial: "" }),

      // === +WEIRD: Heritage-specific fields ===
      // Heritage type (for type="heritage")
      heritageType: new fields.StringField({
        initial: "",
        choices: ["", "elfoid", "dwarfoid", "goblinoid", "custom"]
      }),

      // Heritage traits (heightened senses, toxin resistance, regeneration, etc.)
      heritageTraits: new fields.ArrayField(
        new fields.StringField(),
        { initial: [] }
      ),

      // === +WEIRD: Meld-specific fields ===
      // For technorganic melds (cybertech + Weird fusion)
      isMeld: new fields.BooleanField({ initial: false }),
      meldOrigin: new fields.StringField({ initial: "" }) // What it was before becoming a meld
    };
  }

  /** Computed: is this a heritage augment */
  get isHeritage() {
    return this.type === "heritage";
  }

  /** Computed: is this a weird/supernatural augment */
  get isWeird() {
    return this.type === "heritage" || this.type === "meld" || this.isMeld;
  }

  /** Computed: can use special resistance */
  get canUseSpecialResistance() {
    return !this.specialResistanceUsed;
  }
}
