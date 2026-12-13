import { useId } from "react";

type SubsidiaryBrandProps = {
  name: string;
  sector: string;
  index?: number;
  className?: string;
};

/** A typographic subsidiary lockup built from Lombard's supplied brand mark. */
export default function SubsidiaryBrand({
  name,
  sector,
  index,
  className = "",
}: SubsidiaryBrandProps) {
  const filterId = `lombard-mark-${useId().replace(/:/g, "")}`;

  return (
    <div className={`subsidiary-brand ${className}`}>
      {index !== undefined && <span className="subsidiary-brand-index">0{index}</span>}
      <div className="subsidiary-brand-lockup" role="img" aria-label={name}>
        <svg className="subsidiary-brand-mark" viewBox="490 400 115 115" focusable="false">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.5 -1.5 -1.5 0 3.2"
              />
            </filter>
          </defs>
          <image href="/logolom.png" width="1472" height="704" filter={`url(#${filterId})`} />
        </svg>
        <span className="subsidiary-brand-name">{name}</span>
      </div>
      <span className="subsidiary-brand-sector">{sector}</span>
    </div>
  );
}
