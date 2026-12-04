interface OwnershipConnectorProps {
  percentage: number;
}

/** Garis penghubung vertikal beserta label persentase kepemilikan. */
export function OwnershipConnector({ percentage }: OwnershipConnectorProps) {
  return (
    <div className="relative flex h-12 w-full flex-col items-center justify-center sm:h-14">
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-artha-navy/30" aria-hidden="true" />
      <span className="relative rounded-full bg-artha-navy px-2.5 py-1 text-[11px] font-extrabold tabular-nums text-white shadow-soft ring-2 ring-white sm:px-3.5 sm:text-xs sm:ring-4">
        {percentage}%
      </span>
    </div>
  );
}
