/**
 * Data model for Gear items
 * Gear is declared during play and tracked against Load
 * Extended for +Weird expansion items
 */
export class GearDataModel extends foundry.abstract.TypeDataModel {

  static defineSchema() {
    const fields = foundry.data.fields;

    return {
      description: new fields.HTMLField({ initial: "" }),

      // Load cost (most items = 1, some marked ◇ = 2, ◇◇◇ = 3)
      loadCost: new fields.NumberField({ initial: 1, min: 0, max: 3, integer: true }),

      // Grade: low, mid, high (mid is default)
      grade: new fields.StringField({
        initial: "mid",
        choices: ["low", "mid", "high"]
      }),

      // Status
      depleted: new fields.BooleanField({ initial: false }),
      destroyed: new fields.BooleanField({ initial: false }),
      glitched: new fields.BooleanField({ initial: false }),

      // Is this gear currently being carried?
      carried: new fields.BooleanField({ initial: false }),

      // Category for organization (expanded for +Weird)
      category: new fields.StringField({
        initial: "misc",
        choices: ["weapon", "armor", "tech", "drone", "consumable", "weird", "misc"]
      }),

      // Optional: ammo type for weapons
      ammoType: new fields.StringField({ initial: "" }),

      // === +WEIRD EXPANSION ===
      // Is this a Weird/supernatural item?
      isWeird: new fields.BooleanField({ initial: false }),

      // Type of weird item
      weirdType: new fields.StringField({
        initial: "",
        choices: ["", "catalyst", "juice", "spellZine", "eso", "abbe", "metaArtifact", "other"]
      }),

      // For Spell Zines: what meta-talent effect does it replicate?
      spellEffect: new fields.StringField({ initial: "" }),

      // For Juice: is the user addicted?
      addictive: new fields.BooleanField({ initial: false }),

      // For ESO/ABBE: what meta-talent does it grant?
      grantedTalent: new fields.StringField({ initial: "" }),

      // Weird items have Edge against the ordinary
      hasWeirdEdge: new fields.BooleanField({ initial: false }),

      // Supplier/source (Sigma Biotech, Baba Yaga's, etc.)
      supplier: new fields.StringField({
        initial: "",
        choices: ["", "sigmaBiotech", "babaYaga", "shadowMethod", "other"]
      })
    };
  }

  /** Computed: is this gear usable? */
  get isUsable() {
    return !this.depleted && !this.destroyed;
  }

  /** Computed: is this a weird/supernatural item */
  get isWeirdGear() {
    return this.isWeird || this.category === "weird" || this.weirdType !== "";
  }

  /** Computed: supplier display name */
  get supplierName() {
    const names = {
      sigmaBiotech: "Sigma Biotech Solutions",
      babaYaga: "Baba Yaga's",
      shadowMethod: "The Shadow Method",
      other: "Other"
    };
    return names[this.supplier] ?? "";
  }
}
