/**
 * Data model for Runner (Player Character)
 * Extends foundry's TypeDataModel to define the schema
 */
export class RunnerDataModel extends foundry.abstract.TypeDataModel {

  /** Define the schema for Runner data */
  static defineSchema() {
    const fields = foundry.data.fields;

    return {
      // === IDENTITY ===
      handle: new fields.StringField({ initial: "" }),
      pronouns: new fields.StringField({ initial: "" }),
      look: new fields.StringField({ initial: "" }),

      // === ANGLE (motivation) ===
      // Options: getOut, upgradeLife, makeThemPay, learnTheTruth, lookAfterThem, takeAStand
      angle: new fields.SchemaField({
        type: new fields.StringField({
          initial: "getOut",
          choices: ["getOut", "upgradeLife", "makeThemPay", "learnTheTruth", "lookAfterThem", "takeAStand"]
        }),
        details: new fields.StringField({ initial: "" })
      }),

      // === APPROACHES (4 approaches, rated 0/1/2) ===
      // Players assign ++, +, +, and 0 (so values 2, 1, 1, 0)
      approaches: new fields.SchemaField({
        aggressive: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 2, integer: true }),
          glitched: new fields.BooleanField({ initial: false })
        }),
        smart: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 2, integer: true }),
          glitched: new fields.BooleanField({ initial: false })
        }),
        empathic: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 2, integer: true }),
          glitched: new fields.BooleanField({ initial: false })
        }),
        stealthy: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 2, integer: true }),
          glitched: new fields.BooleanField({ initial: false })
        })
      }),

      // === SKILLS (11 skills, 0-3 dice each) ===
      // 3 dice in a skill = has an Expertise
      skills: new fields.SchemaField({
        analyze: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        athletics: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        closeCombat: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        coding: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        influence: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        piloting: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        rangedCombat: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        rigging: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        sciences: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        streetwise: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        }),
        attune: new fields.SchemaField({
          value: new fields.NumberField({ initial: 0, min: 0, max: 3, integer: true }),
          expertise: new fields.StringField({ initial: "" })
        })
      }),

      // === STRESS (8 boxes) ===
      stress: new fields.SchemaField({
        value: new fields.NumberField({ initial: 0, min: 0, max: 8, integer: true }),
        max: new fields.NumberField({ initial: 8, integer: true }),
        overloaded: new fields.BooleanField({ initial: false })
      }),

      // === HARM (3 levels + OUT) ===
      harm: new fields.SchemaField({
        level1: new fields.SchemaField({
          description: new fields.StringField({ initial: "" }),
          penalty: new fields.NumberField({ initial: -1, integer: true })
        }),
        level2: new fields.SchemaField({
          description: new fields.StringField({ initial: "" }),
          penalty: new fields.NumberField({ initial: -1, integer: true })
        }),
        level3: new fields.SchemaField({
          description: new fields.StringField({ initial: "" }),
          penalty: new fields.NumberField({ initial: 0, integer: true })  // Level 3 = OUT
        })
      }),

      // === LOAD ===
      // Light=3, Medium=5, Heavy=7
      load: new fields.SchemaField({
        level: new fields.StringField({
          initial: "medium",
          choices: ["light", "medium", "heavy"]
        }),
        current: new fields.NumberField({ initial: 0, min: 0, integer: true })
      }),

      // === ECONOMY ===
      debt: new fields.NumberField({ initial: 0, min: 0, integer: true }),
      cred: new fields.NumberField({ initial: 0, min: 0, integer: true }),

      // === HUNTED ===
      hunted: new fields.SchemaField({
        active: new fields.BooleanField({ initial: false }),
        hunter: new fields.StringField({ initial: "" }),
        reason: new fields.StringField({ initial: "" })
      }),

      // === SIGNATURE AUGMENTATION ===
      // The one augmentation all runners start with
      signatureAugmentation: new fields.SchemaField({
        name: new fields.StringField({ initial: "" }),
        feature: new fields.StringField({ initial: "" }),
        glitched: new fields.BooleanField({ initial: false })
      }),

      // === +WEIRD EXPANSION ===
      // Meta-human heritage (can also be signature augment)
      heritage: new fields.SchemaField({
        type: new fields.StringField({
          initial: "",
          choices: ["", "elfoid", "dwarfoid", "goblinoid", "custom"]
        }),
        name: new fields.StringField({ initial: "" }),  // Custom heritage name
        traits: new fields.StringField({ initial: "" }), // Physical/cultural traits
        isSignatureAugment: new fields.BooleanField({ initial: false })
      }),

      // Weird Drawbacks
      weirdDrawbacks: new fields.SchemaField({
        // Strange Dependency - need odd substance to benefit from Taking a Breather
        strangeDependency: new fields.SchemaField({
          active: new fields.BooleanField({ initial: false }),
          substance: new fields.StringField({ initial: "" })
        }),
        // Weakness - Level 1 harm from contact with certain substance
        weakness: new fields.SchemaField({
          active: new fields.BooleanField({ initial: false }),
          substance: new fields.StringField({
            initial: "",
            choices: ["", "coldIron", "silver", "salt", "sunlight", "custom"]
          }),
          customSubstance: new fields.StringField({ initial: "" })
        }),
        // Trauma - Start glitched on an approach
        trauma: new fields.SchemaField({
          active: new fields.BooleanField({ initial: false }),
          affectedApproach: new fields.StringField({
            initial: "",
            choices: ["", "aggressive", "smart", "empathic", "stealthy"]
          })
        })
      }),

      // === PRDTR EXPANSION ===
      // Synergy pool (team resource) - per-runner contribution
      synergy: new fields.SchemaField({
        // Whether using PRDTR mode
        enabled: new fields.BooleanField({ initial: false }),
        // Team synergy pool contribution (default 1 per runner)
        contribution: new fields.NumberField({ initial: 1, min: 0, integer: true })
      }),

      // === NOTES ===
      notes: new fields.HTMLField({ initial: "" })
    };
  }

  /** Computed: maximum load based on load level */
  get maxLoad() {
    const loadLevels = { light: 3, medium: 5, heavy: 7 };
    return loadLevels[this.load.level] ?? 5;
  }

  /** Computed: total skill dice (for character creation validation) */
  get totalSkillDice() {
    let total = 0;
    for (const skill of Object.values(this.skills)) {
      total += skill.value;
    }
    return total;
  }

  /** Computed: is the character OUT (level 3 harm filled) */
  get isOut() {
    return this.harm.level3.description !== "";
  }

  /** Computed: is this a meta-human (has heritage) */
  get isMetaHuman() {
    return this.heritage.type !== "";
  }

  /** Computed: has any weird drawbacks active */
  get hasWeirdDrawbacks() {
    return this.weirdDrawbacks.strangeDependency.active ||
           this.weirdDrawbacks.weakness.active ||
           this.weirdDrawbacks.trauma.active;
  }

  /** Computed: is PRDTR mode enabled */
  get isPrdtrMode() {
    return this.synergy.enabled;
  }
}
