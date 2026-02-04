/**
 * Runner Character Sheet
 * Extends Foundry's ActorSheet to display and edit Runner data
 */

export class RunnerSheet extends ActorSheet {


  // ============================================
  // STATIC DEFAULT OPTIONS
  // ============================================
  // TODO: Define a static getter called "defaultOptions"

  // This merges your options with the parent class options using:
  //   return foundry.utils.mergeObject(super.defaultOptions, { ... });
  //
  // Options to set:
  //   classes: ["cbrpnk", "sheet", "actor", "runner"]  // CSS classes for styling
  //   template: "systems/cbrpnk/templates/actor/runner-sheet.hbs"  // Path to HTML template
  //   width: 600          // Default window width
  //   height: 700         // Default window height
  //   tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "main" }]
  static get defaultOptions()  {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["cbrpnk", "sheet", "actor", "runner"], //CSS classes for styling
      template: "systems/cbrpnk/templates/actor/runner-sheet.hbs", //Path to html template
      width: 600,
      height: 700,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector:".sheet-body", initial: "main"}]
    })
  }


  // ============================================
  // GET DATA FOR TEMPLATE
  // ============================================
  // TODO: Define an async method called "getData"
  // This prepares data to send to the Handlebars template
  //
  // Steps:
  // 1. Call const context = await super.getData();  // Get base data
  // 2. Add useful references:
  //    context.system = this.actor.system;  // Shortcut to system data
  //    context.flags = this.actor.flags;    // Actor flags
  // 3. Return context;
  async getData() {
    const context = await super.getData();
    context.system = this.actor.system;
    context.flags = this.actor.flags;
    return context;
  }


  // ============================================
  // ACTIVATE EVENT LISTENERS
  // ============================================
  // TODO: Define a method called "activateListeners" that takes "html" as parameter
  // This sets up click handlers and other interactivity
  //
  // Steps:
  // 1. Call super.activateListeners(html);  // Always call parent first
  // 2. Return early if not editable: if (!this.isEditable) return;
  // 3. Add event listeners for interactive elements, e.g.:
  //    html.find(".stress-box").click(this._onStressClick.bind(this));
  //    html.find(".roll-dice").click(this._onRollDice.bind(this));



  // ============================================
  // CUSTOM EVENT HANDLERS
  // ============================================
  // TODO: Add handler methods for your click events
  // Example for stress box clicking:
  //
  // async _onStressClick(event) {
  //   event.preventDefault();
  //   const currentStress = this.actor.system.stress.value;
  //   // Toggle or increment stress, then update:
  //   await this.actor.update({ "system.stress.value": newValue });
  // }

}
