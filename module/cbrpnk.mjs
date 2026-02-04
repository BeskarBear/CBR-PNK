/**
 * CBR+PNK - Cyberpunk one-shots Forged in the Dark
 * Main system entry point
 */

// Import data models
import { RunnerDataModel, GearDataModel, AugmentationDataModel, MetaTalentDataModel } from "./data/_module.mjs";
import { RunnerSheet } from "./sheets/runner-sheet.mjs"

// TODO: Import the RunnerSheet class from "./sheets/runner-sheet.mjs"


/* -------------------------------------------- */
/*  Foundry VTT Initialization                  */
/* -------------------------------------------- */

Hooks.once('init', async function() {
  console.log('CBR+PNK | Initializing system');

  // Store reference to system config on game object for easy access
  game.cbrpnk = {
    // We'll add helper functions here later
  };

  // ============================================
  // REGISTER DATA MODELS
  // ============================================
  // This tells Foundry what data structure to use for each document type
  CONFIG.Actor.dataModels = {
    runner: RunnerDataModel
  };

  CONFIG.Item.dataModels = {
    gear: GearDataModel,
    augmentation: AugmentationDataModel,
    metaTalent: MetaTalentDataModel
  };

  // ============================================
  // REGISTER SHEET CLASSES
  // ============================================
  // TODO: Unregister Foundry's default sheets and register our custom ones
  //
  // For Actors:
  //   Actors.unregisterSheet("core", ActorSheet);
  //   Actors.registerSheet("cbrpnk", RunnerSheet, {
  //     types: ["runner"],       // Which actor types use this sheet
  //     makeDefault: true,       // Make it the default for this type
  //     label: "CBRPNK.SheetRunner"  // Display name (add to lang/en.json)
  //   });
  //
  // For Items (when you create GearSheet and AugmentationSheet):
  //   Items.unregisterSheet("core", ItemSheet);
  //   Items.registerSheet("cbrpnk", GearSheet, { types: ["gear"], ... });
  Actors.unregisterSheet("core", ActorSheet);
  Actors.registerSheet("cbrpnk", RunnerSheet, {
    types: ["runner"],
    makeDefault: true,
    label: "CBRPNK.SheetRunner"
  });

  // ============================================
  // REGISTER HANDLEBARS HELPERS
  // ============================================

  // "eq" helper - equality check for conditionals
  // Usage: {{#if (eq system.angle.type "getOut")}}selected{{/if}}
  Handlebars.registerHelper('eq', (a, b) => a === b);

  // "times" helper - loop N times
  // Usage: {{#times 8}}...{{/times}}
  Handlebars.registerHelper('times', function(n, block) {
    let result = '';
    for (let i = 0; i < n; i++) {
      result += block.fn(i);
    }
    return result;
  });


  // ============================================
  // PRELOAD TEMPLATES
  // ============================================
  // TODO: Preload partial templates for faster rendering
  //   return loadTemplates([
  //     "systems/cbrpnk/templates/actor/partials/approaches.hbs",
  //     "systems/cbrpnk/templates/actor/partials/skills.hbs",
  //   ]);

});

/* -------------------------------------------- */
/*  Ready Hook                                  */
/* -------------------------------------------- */

Hooks.once('ready', async function() {
  console.log('CBR+PNK | System ready');
});
