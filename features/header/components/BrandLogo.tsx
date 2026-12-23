interface BrandLogoProps {
  name: string;
}

export function BrandLogo({ name }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center" aria-label={name}>
      <span
        className="text-lg font-bold tracking-[-0.04em] text-site-navy md:text-[1.375rem]"
        aria-hidden="true"
      >
        {name}
        <span className="text-site-red">.</span>
      </span>
    </span>
  );
}
