import Svg, { Path } from "react-native-svg";
import { colors } from "@/constants/theme";

/**
 * 🌿 Иконки из макета. Каждая иконка — это линия (path), нарисованная
 * на квадрате 24×24. Чтобы добавить новую иконку, допиши её сюда.
 */
const paths = {
  leaf: "M20.5 3.5c-6 0-12 2-13.6 7.1-1 3.2.8 5.9 3.8 5.9 5.8 0 9.8-5.3 9.8-13ZM4 21c2-4 5.3-7.5 10-10.5",
  home: "m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 21v-7h6v7",
  camera:
    "M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  scan: "M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3m5-4h8",
  book: "M12 5v16m0-16C9 3 5 3 3 4v15c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 1Z",
  heart:
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  pin: "M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  search: "M15.5 15.5 21 21m-3-11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  back: "M20 12H5m6 6-6-6 6-6",
  next: "m9 18 6-6-6-6",
  sparkle: "M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z",
  image: "M3 20h18V4H3Zm0-4 5-5 5 5 3-3 5 5M16 8h.01",
  flash: "m13 2-9 12h7l-1 8 10-12h-7z",
  info: "M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
  wifi: "M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
};

export type IconName = keyof typeof paths;

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  /** true — закрасить иконку (например, сердечко в избранном). */
  filled?: boolean;
};

export function Icon({ name, size = 22, color = colors.ink, filled = false }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"}>
      <Path
        d={paths[name]}
        stroke={color}
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
