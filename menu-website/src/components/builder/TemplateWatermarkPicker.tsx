import type { ChangeEvent } from "react";
import type { PdfStylePreferences, TemplateStyle, WatermarkOption } from "@/domain/templates";
import {
  borderStyleLabels,
  borderStyles,
  professionalColorPresets,
  resolvePdfStylePreferences,
  templateLabels,
  templateStyles,
  watermarkLabels,
  watermarkOptions
} from "@/domain/templates";
import { SegmentedControl } from "@/components/shared/Controls";
import { FormField } from "@/components/shared/FormField";

export function TemplateWatermarkPicker({
  templateStyle,
  watermarkOption,
  pdfStyle,
  watermarkImage,
  onTemplateChange,
  onWatermarkChange,
  onStyleChange,
  onWatermarkImageChange
}: {
  templateStyle: TemplateStyle;
  watermarkOption: WatermarkOption;
  pdfStyle: PdfStylePreferences;
  watermarkImage?: string;
  onTemplateChange: (value: TemplateStyle) => void;
  onWatermarkChange: (value: WatermarkOption) => void;
  onStyleChange: (value: PdfStylePreferences) => void;
  onWatermarkImageChange: (value: string) => void;
}) {
  const resolvedStyle = resolvePdfStylePreferences(templateStyle, pdfStyle);

  const updateStyle = (next: Partial<PdfStylePreferences>) => onStyleChange({ ...resolvedStyle, ...next });

  const loadWatermarkImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result === "string") {
        onWatermarkImageChange(reader.result);
        onWatermarkChange("image-watermark");
      }
    });
    reader.readAsDataURL(file);
  };

  return (
    <section className="panel">
      <h2>Design</h2>
      <div className="field-grid">
        <SegmentedControl label="Template" value={templateStyle} options={templateStyles} labels={templateLabels} onChange={onTemplateChange} />
        <SegmentedControl label="Watermark" value={watermarkOption} options={watermarkOptions} labels={watermarkLabels} onChange={onWatermarkChange} />
        <SegmentedControl label="Border" value={resolvedStyle.borderStyle} options={borderStyles} labels={borderStyleLabels} onChange={(borderStyle) => updateStyle({ borderStyle })} />
        <FormField label="Event Title Color" type="color" value={resolvedStyle.eventTitleColor} onChange={(eventTitleColor) => updateStyle({ eventTitleColor })} />
        <FormField label="Section Title Color" type="color" value={resolvedStyle.sectionTitleColor} onChange={(sectionTitleColor) => updateStyle({ sectionTitleColor })} />
        <FormField label="Background Color" type="color" value={resolvedStyle.backgroundColor} onChange={(backgroundColor) => updateStyle({ backgroundColor })} />
        <div className="swatch-row" aria-label="Professional color presets">
          {professionalColorPresets.map((color) => (
            <button
              className="swatch"
              key={color}
              style={{ backgroundColor: color }}
              type="button"
              title={color}
              aria-label={`Use ${color}`}
              onClick={() => updateStyle({ eventTitleColor: color })}
            />
          ))}
        </div>
        <label className="field" htmlFor="watermark-image">
          <span>Watermark Image</span>
          <input id="watermark-image" type="file" accept="image/png,image/jpeg" onChange={loadWatermarkImage} />
          {watermarkImage ? <small>Image watermark selected.</small> : <small>PNG or JPG works best.</small>}
        </label>
      </div>
    </section>
  );
}
