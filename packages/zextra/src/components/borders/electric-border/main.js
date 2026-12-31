import { callWithOptionalProps, tags, UIElement } from "ziko/dom";
import { ElectricBorderEngine } from "./engine.js";

const { canvas, div } = tags;

class UIElectricBorder extends UIElement {
  constructor(options = {}, ...items) {
    super({ element: "div", name: "electric_border" });
    this.setAttr({ class: "zextra-electric-border" });

    this.canvas = canvas({ "aria-hidden": "true" });
    this.canvasWrapper = div({ class: "canvas-wrapper" }, this.canvas);
    this.glowLayers = div(
      { class: "glow-layers", "aria-hidden": "true" },
      div({ class: "glow-layer glow-1" }),
      div({ class: "glow-layer glow-2" }),
      div({ class: "glow-layer glow-3" }),
    );
    this.cardContent = div({ class: "card-content" }, ...items);
    this.append(this.canvasWrapper, this.glowLayers, this.cardContent);

    this.engine = new ElectricBorderEngine(
      this.element,
      this.canvas.element,
      options,
    );
  }

  destroy() {
    this.engine.destroy();
    return super.destroy();
  }
}

export const ElectricBorder = callWithOptionalProps(UIElectricBorder);