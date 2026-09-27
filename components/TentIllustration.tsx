type TentIllustrationProps = {
  variant: "high-peak" | "clear-span" | "transparent" | "a-frame";
  label: string;
};

const outlines = {
  "high-peak": (
    <>
      <path d="M39 168 133 72l94 96M51 168h164M64 168v42m139-42v42" />
      <path d="M82 124h102M101 105h65M133 72v96" strokeDasharray="5 7" />
    </>
  ),
  "clear-span": (
    <>
      <path d="M38 169v-14c0-37 28-66 63-66h64c35 0 63 29 63 66v14M51 169h164M53 169v41m160-41v41" />
      <path d="M76 117c12-14 25-21 41-21h32c16 0 29 7 41 21M80 121v40m107-40v40" strokeDasharray="5 7" />
    </>
  ),
  transparent: (
    <>
      <path d="m43 165 90-83 90 83v45H43v-45ZM43 165h180M133 82v128M88 124l45 41 45-41" />
      <path d="M65 151v42m136-42v42M88 125l45-43 45 43" strokeDasharray="5 7" />
    </>
  ),
  "a-frame": (
    <>
      <path d="m47 164 86-91 86 91v46H47v-46ZM47 164h172M68 142v49m130-49v49M133 73v137" />
      <path d="M86 123h94M102 106h62" strokeDasharray="5 7" />
    </>
  ),
};

export default function TentIllustration({
  variant,
  label,
}: TentIllustrationProps) {
  return (
    <svg
      role="img"
      aria-label={`${label} tent outline illustration`}
      viewBox="0 0 266 238"
      fill="none"
      className="h-full w-full"
    >
      <path
        d="M28 210h210M39 220h188"
        stroke="currentColor"
        strokeOpacity=".25"
        strokeWidth="1"
      />
      <g
        stroke="currentColor"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeWidth="2.5"
      >
        {outlines[variant]}
      </g>
      <circle cx="133" cy="72" r="4" fill="currentColor" />
      <circle cx="133" cy="73" r="10" stroke="currentColor" strokeOpacity=".45" />
    </svg>
  );
}
