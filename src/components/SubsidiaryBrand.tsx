type SubsidiaryBrandProps = {
  name: string;
  index?: number;
  className?: string;
};

/** A subsidiary lockup built from the Broad Street B mark. */
export default function SubsidiaryBrand({
  name,
  index,
  className = "",
}: SubsidiaryBrandProps) {
  return (
    <div className={`subsidiary-brand ${className}`}>
      {index !== undefined && <span className="subsidiary-brand-index">0{index}</span>}
      <div className="subsidiary-brand-lockup" role="img" aria-label={name}>
        <img
          className="subsidiary-brand-mark"
          src="/broad-street-mark-light.png"
          alt=""
          aria-hidden="true"
          width={512}
          height={513}
        />
        <span className="subsidiary-brand-name">{name}</span>
      </div>
    </div>
  );
}
