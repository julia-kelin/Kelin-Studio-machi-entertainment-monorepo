/**
 * Single icon entry point for the application.
 *
 * All interface glyphs come from Phosphor. Keeping the public aliases here
 * lets product code use semantic names while preventing another icon set from
 * being introduced ad hoc.
 */
import type { ComponentType } from "react";
import type { IconProps } from "@phosphor-icons/react/lib";
import {
  ArrowRightIcon,
  CalendarBlankIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CheckIcon,
  CheckCircleIcon,
  CircleIcon,
  CirclesThreePlusIcon,
  ConfettiIcon,
  FunnelSimpleIcon,
  GlobeHemisphereWestIcon,
  HeartIcon,
  ListIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  MapTrifoldIcon,
  MartiniIcon,
  MaskHappyIcon,
  MusicNotesIcon,
  MinusIcon,
  InfoIcon,
  PaletteIcon,
  PlusIcon,
  ShareNetworkIcon,
  SmileyIcon,
  SparkleIcon,
  UsersThreeIcon,
  XIcon,
} from "@phosphor-icons/react/ssr";

export type AppIcon = ComponentType<IconProps>;

export const Search = MagnifyingGlassIcon;
export const ArrowRight = ArrowRightIcon;
export const ChevronLeft = CaretLeftIcon;
export const ChevronRight = CaretRightIcon;
export const ChevronDown = CaretDownIcon;
export const Menu = ListIcon;
export const Close = XIcon;
export const Globe = GlobeHemisphereWestIcon;
export const Share = ShareNetworkIcon;
export const Calendar = CalendarBlankIcon;
export const Pin = MapPinIcon;
export const Lock = LockSimpleIcon;
export const Check = CheckIcon;
export const CheckCircle = CheckCircleIcon;
export const Circle = CircleIcon;
export const Info = InfoIcon;
export const Minus = MinusIcon;
export const Plus = PlusIcon;
export const Filter = FunnelSimpleIcon;
export const MapIcon = MapTrifoldIcon;
export const Sparkle = SparkleIcon;

export function Heart({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return <HeartIcon {...props} weight={filled ? "fill" : props.weight ?? "regular"} />;
}

export const CatMusic = MusicNotesIcon;
export const CatTheatre = MaskHappyIcon;
export const CatImmersive = CirclesThreePlusIcon;
export const CatComedy = SmileyIcon;
export const CatNightlife = MartiniIcon;
export const CatFamily = UsersThreeIcon;
export const CatArts = PaletteIcon;
export const CatFestivals = ConfettiIcon;

export const CATEGORY_ICONS: Record<string, AppIcon> = {
  "Live Music": CatMusic,
  Theatre: CatTheatre,
  Immersive: CatImmersive,
  Comedy: CatComedy,
  Nightlife: CatNightlife,
  Family: CatFamily,
  Arts: CatArts,
  Festivals: CatFestivals,
};
